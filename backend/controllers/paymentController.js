const crypto = require('crypto');
const { getRazorpay } = require('../config/razorpay');
const planModel = require('../models/planModel');
const transactionModel = require('../models/transactionModel');
const userModel = require('../models/userModel');

exports.listPlans = async (_req, res) => {
  try {
    const plans = await planModel.listActive();
    return res.json({ plans });
  } catch (err) {
    console.error('listPlans error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { plan_code } = req.body || {};
    if (!plan_code) {
      return res.status(400).json({ message: 'plan_code is required' });
    }

    const plan = await planModel.findByCode(plan_code);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }
    if (!plan.is_active) {
      return res
        .status(400)
        .json({ message: 'This plan is no longer available' });
    }
    if (!plan.is_paid || plan.price_paise <= 0) {
      return res
        .status(400)
        .json({ message: 'This plan does not require payment' });
    }

    const razorpay = getRazorpay();
    const order = await razorpay.orders.create({
      amount: plan.price_paise,
      currency: 'INR',
      receipt: `cf_${req.user.id}_${Date.now()}`,
      notes: {
        user_id: String(req.user.id),
        plan_code: plan.code,
      },
    });

    await transactionModel.create({
      user_id: req.user.id,
      plan_code: plan.code,
      razorpay_order_id: order.id,
      amount_paise: plan.price_paise,
    });

    return res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: process.env.RAZORPAY_KEY_ID,
      plan: {
        code: plan.code,
        name: plan.name,
        credits: plan.credits,
      },
    });
  } catch (err) {
    console.error('createOrder error:', err);
    const message =
      err && err.error && err.error.description
        ? err.error.description
        : 'Could not create payment order';
    return res.status(500).json({ message });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body || {};

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res
        .status(400)
        .json({ message: 'Missing payment verification fields' });
    }

    // Look up the transaction we created so we know the user + plan + amount
    // intended for this order. Never trust the client to tell us the plan.
    const tx = await transactionModel.findByOrderId(razorpay_order_id);
    if (!tx) {
      return res.status(404).json({ message: 'Order not found' });
    }
    if (tx.user_id !== req.user.id) {
      return res.status(403).json({ message: 'Order does not belong to user' });
    }

    // HMAC-SHA256(order_id|payment_id, key_secret) must equal signature.
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const ok =
      expected.length === razorpay_signature.length &&
      crypto.timingSafeEqual(
        Buffer.from(expected),
        Buffer.from(razorpay_signature)
      );

    if (!ok) {
      await transactionModel.markFailed(razorpay_order_id);
      return res.status(400).json({ message: 'Invalid payment signature' });
    }

    // Idempotency: only mark paid + apply upgrade once.
    const firstTime = await transactionModel.markPaid({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    if (firstTime) {
      const plan = await planModel.findByCode(tx.plan_code);
      if (!plan) {
        return res
          .status(500)
          .json({ message: 'Plan associated with order is missing' });
      }
      await userModel.applyPlanUpgrade(req.user.id, plan.code, plan.credits);
    }

    const user = await userModel.findById(req.user.id);
    return res.json({
      message: 'Payment verified',
      user,
    });
  } catch (err) {
    console.error('verifyPayment error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
