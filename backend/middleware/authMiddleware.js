const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Missing or malformed token' });
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Block tokens belonging to suspended accounts even if the JWT
    // was issued before the block.
    const user = await userModel.findById(payload.sub);
    if (!user) {
      return res.status(401).json({ message: 'Account not found' });
    }
    if (user.is_blocked) {
      return res
        .status(403)
        .json({ message: 'This account has been blocked. Contact support.' });
    }

    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

module.exports = requireAuth;
