const transactionModel = require('../models/transactionModel');

const MAX_LIMIT = 100;

function publicTransaction(t) {
  if (!t) return null;
  return {
    id: t.id,
    user_id: t.user_id,
    email: t.email,
    first_name: t.first_name,
    last_name: t.last_name,
    plan_code: t.plan_code,
    razorpay_order_id: t.razorpay_order_id,
    razorpay_payment_id: t.razorpay_payment_id,
    amount_paise: t.amount_paise,
    status: t.status,
    created_at: t.created_at,
    updated_at: t.updated_at,
  };
}

exports.stats = async (_req, res) => {
  try {
    const stats = await transactionModel.getAdminStats();
    return res.json(stats);
  } catch (err) {
    console.error('admin transaction stats error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deletePending = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid transaction id' });
    }
    const ok = await transactionModel.deletePending(id);
    if (!ok) {
      // Either the row doesn't exist, or it isn't pending — both
      // resolve to a 404 from the admin's perspective. We never let
      // the admin delete `paid` or `failed` rows.
      return res.status(404).json({
        message: 'Pending transaction not found (only pending orders can be deleted)',
      });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error('admin delete pending transaction error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteAllPending = async (_req, res) => {
  try {
    const deleted = await transactionModel.deleteAllPending();
    return res.json({ ok: true, deleted });
  } catch (err) {
    console.error('admin delete all pending error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.list = async (req, res) => {
  try {
    const q = String(req.query.q || '').trim().slice(0, 100);
    const status = String(req.query.status || '').trim();
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(1, parseInt(req.query.limit, 10) || 20)
    );

    const { items, total } = await transactionModel.listForAdmin({
      q,
      status,
      page,
      limit,
    });
    return res.json({
      items: items.map(publicTransaction),
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    console.error('admin list transactions error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
