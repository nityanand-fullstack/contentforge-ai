const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const SALT_ROUNDS = 10;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_USE_CASES = ['Content Creator', 'Student', 'Coaching Institute'];

function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function publicUser(u) {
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

exports.signup = async (req, res) => {
  try {
    const { first_name, last_name, email, password, phone, use_case } =
      req.body || {};

    if (!first_name || !last_name || !email || !password) {
      return res
        .status(400)
        .json({ message: 'First name, last name, email and password are required' });
    }
    const normalizedEmail = String(email).trim().toLowerCase();
    if (!EMAIL_RE.test(normalizedEmail)) {
      return res.status(400).json({ message: 'Invalid email address' });
    }
    if (String(password).length < 8) {
      return res
        .status(400)
        .json({ message: 'Password must be at least 8 characters' });
    }
    if (use_case && !ALLOWED_USE_CASES.includes(use_case)) {
      return res.status(400).json({ message: 'Invalid use case' });
    }

    const existing = await userModel.findByEmail(normalizedEmail);
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const id = await userModel.create({
      first_name: String(first_name).trim(),
      last_name: String(last_name).trim(),
      email: normalizedEmail,
      password: hash,
      phone: phone ? String(phone).trim() : null,
      use_case: use_case || null,
    });

    const user = await userModel.findById(id);
    const token = signToken(user);

    return res.status(201).json({ token, user: publicUser(user) });
  } catch (err) {
    if (err && err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already registered' });
    }
    console.error('signup error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    const user = await userModel.findByEmail(
      String(email).trim().toLowerCase()
    );
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (user.is_blocked) {
      return res
        .status(403)
        .json({ message: 'This account has been blocked. Contact support.' });
    }

    const token = signToken(user);
    return res.json({
      token,
      user: publicUser(user),
      credits: user.credits,
    });
  } catch (err) {
    console.error('login error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
