const planModel = require('../models/planModel');

const CODE_RE = /^[a-z0-9][a-z0-9_-]{1,31}$/;
const MAX_PRICE_PAISE = 1_000_000_00; // 1 crore rupees, sanity ceiling
const MAX_CREDITS = 1_000_000;

function publicPlan(p) {
  if (!p) return null;
  return {
    code: p.code,
    name: p.name,
    price_paise: p.price_paise,
    credits: p.credits,
    is_paid: !!p.is_paid,
    is_active: !!p.is_active,
    created_at: p.created_at,
    updated_at: p.updated_at,
  };
}

exports.list = async (_req, res) => {
  try {
    const plans = await planModel.listForAdmin();
    return res.json({ plans: plans.map(publicPlan) });
  } catch (err) {
    console.error('admin list plans error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { code, name, price_paise, credits, is_paid, is_active } =
      req.body || {};

    if (typeof code !== 'string' || !CODE_RE.test(code.toLowerCase().trim())) {
      return res.status(400).json({
        message:
          'code must be 2-32 chars, lowercase letters, digits, underscore or dash',
      });
    }
    const normCode = code.toLowerCase().trim();

    if (typeof name !== 'string' || !name.trim() || name.length > 64) {
      return res
        .status(400)
        .json({ message: 'name is required (max 64 chars)' });
    }

    const price = Number(price_paise);
    if (!Number.isInteger(price) || price < 0 || price > MAX_PRICE_PAISE) {
      return res
        .status(400)
        .json({ message: `price_paise must be an integer 0–${MAX_PRICE_PAISE}` });
    }

    const cr = Number(credits);
    if (!Number.isInteger(cr) || cr < 0 || cr > MAX_CREDITS) {
      return res
        .status(400)
        .json({ message: `credits must be an integer 0–${MAX_CREDITS}` });
    }

    const existing = await planModel.findByCode(normCode);
    if (existing) {
      return res
        .status(409)
        .json({ message: `Plan with code "${normCode}" already exists` });
    }

    const created = await planModel.create({
      code: normCode,
      name: name.trim(),
      price_paise: price,
      credits: cr,
      is_paid: !!is_paid,
      is_active: is_active === undefined ? true : !!is_active,
    });

    return res.status(201).json({ plan: publicPlan(created) });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Plan code already exists' });
    }
    console.error('admin create plan error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const code = String(req.params.code || '').toLowerCase().trim();
    if (!CODE_RE.test(code)) {
      return res.status(400).json({ message: 'Invalid plan code' });
    }
    const existing = await planModel.findByCode(code);
    if (!existing) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    const patch = {};
    const { name, price_paise, credits, is_paid, is_active } = req.body || {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim() || name.length > 64) {
        return res
          .status(400)
          .json({ message: 'name must be a non-empty string ≤64 chars' });
      }
      patch.name = name.trim();
    }
    if (price_paise !== undefined) {
      const price = Number(price_paise);
      if (!Number.isInteger(price) || price < 0 || price > MAX_PRICE_PAISE) {
        return res
          .status(400)
          .json({ message: `price_paise must be an integer 0–${MAX_PRICE_PAISE}` });
      }
      patch.price_paise = price;
    }
    if (credits !== undefined) {
      const cr = Number(credits);
      if (!Number.isInteger(cr) || cr < 0 || cr > MAX_CREDITS) {
        return res
          .status(400)
          .json({ message: `credits must be an integer 0–${MAX_CREDITS}` });
      }
      patch.credits = cr;
    }
    if (is_paid !== undefined) {
      if (typeof is_paid !== 'boolean') {
        return res
          .status(400)
          .json({ message: 'is_paid must be true or false' });
      }
      patch.is_paid = is_paid;
    }
    if (is_active !== undefined) {
      if (typeof is_active !== 'boolean') {
        return res
          .status(400)
          .json({ message: 'is_active must be true or false' });
      }
      patch.is_active = is_active;
    }

    const updated = await planModel.update(code, patch);
    return res.json({ plan: publicPlan(updated) });
  } catch (err) {
    console.error('admin update plan error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.setActive = async (req, res) => {
  try {
    const code = String(req.params.code || '').toLowerCase().trim();
    if (!CODE_RE.test(code)) {
      return res.status(400).json({ message: 'Invalid plan code' });
    }
    const { active } = req.body || {};
    if (typeof active !== 'boolean') {
      return res.status(400).json({ message: '`active` must be true or false' });
    }
    const updated = await planModel.setActive(code, active);
    if (!updated) return res.status(404).json({ message: 'Plan not found' });
    return res.json({ plan: publicPlan(updated) });
  } catch (err) {
    console.error('admin setActive plan error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
