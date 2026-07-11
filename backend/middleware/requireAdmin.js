const jwt = require('jsonwebtoken');

function requireAdmin(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Missing or malformed token' });
    }
    if (!process.env.JWT_ADMIN_SECRET) {
      console.error('JWT_ADMIN_SECRET is not set');
      return res
        .status(500)
        .json({ message: 'Admin auth is not configured on the server' });
    }
    const payload = jwt.verify(token, process.env.JWT_ADMIN_SECRET);
    if (payload.kind !== 'admin') {
      return res.status(401).json({ message: 'Not an admin token' });
    }
    req.admin = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired admin token' });
  }
}

module.exports = requireAdmin;
