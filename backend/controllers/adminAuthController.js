const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const adminModel = require('../models/adminModel');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signAdminToken(admin) {
  return jwt.sign(
    { sub: admin.id, email: admin.email, kind: 'admin' },
    process.env.JWT_ADMIN_SECRET,
    { expiresIn: process.env.JWT_ADMIN_EXPIRES_IN || '12h' }
  );
}

function publicAdmin(a) {
  return {
    id: a.id,
    email: a.email,
    name: a.name,
    created_at: a.created_at,
  };
}

exports.login = async (req, res) => {
  try {
    if (!process.env.JWT_ADMIN_SECRET) {
      return res
        .status(500)
        .json({ message: 'Admin auth is not configured on the server' });
    }

    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (!EMAIL_RE.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }

    const admin = await adminModel.findByEmail(normalizedEmail);
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = signAdminToken(admin);
    return res.json({ token, admin: publicAdmin(admin) });
  } catch (err) {
    console.error('admin login error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.me = async (req, res) => {
  try {
    const admin = await adminModel.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }
    return res.json({ admin });
  } catch (err) {
    console.error('admin me error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
