const userModel = require('../models/userModel');

const MAX_LIMIT = 100;

function publicUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    first_name: u.first_name,
    last_name: u.last_name,
    email: u.email,
    phone: u.phone,
    use_case: u.use_case,
    credits: u.credits,
    plan: u.plan || 'free',
    is_blocked: !!u.is_blocked,
    created_at: u.created_at,
  };
}

exports.list = async (req, res) => {
  try {
    const q = String(req.query.q || '').trim().slice(0, 100);
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(1, parseInt(req.query.limit, 10) || 20)
    );

    const { items, total } = await userModel.listForAdmin({ q, page, limit });
    return res.json({
      items: items.map(publicUser),
      total,
      page,
      limit,
      pages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    console.error('admin list users error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid user id' });
    }
    const user = await userModel.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ user: publicUser(user) });
  } catch (err) {
    console.error('admin getById error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.setBlocked = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid user id' });
    }
    const { blocked } = req.body || {};
    if (typeof blocked !== 'boolean') {
      return res
        .status(400)
        .json({ message: '`blocked` must be true or false' });
    }
    const ok = await userModel.setBlocked(id, blocked);
    if (!ok) return res.status(404).json({ message: 'User not found' });
    const user = await userModel.findById(id);
    return res.json({ user: publicUser(user) });
  } catch (err) {
    console.error('admin setBlocked error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.setCredits = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: 'Invalid user id' });
    }
    const { credits } = req.body || {};
    const n = Number(credits);
    if (!Number.isFinite(n) || n < 0 || n > 1_000_000) {
      return res
        .status(400)
        .json({ message: '`credits` must be an integer between 0 and 1,000,000' });
    }
    const newValue = await userModel.setCredits(id, n);
    if (newValue === null) {
      return res.status(404).json({ message: 'User not found' });
    }
    const user = await userModel.findById(id);
    return res.json({ user: publicUser(user) });
  } catch (err) {
    console.error('admin setCredits error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
