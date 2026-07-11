const userModel = require('../models/userModel');

function requireCredits(amount) {
  return async (req, res, next) => {
    try {
      const credits = await userModel.getCredits(req.user.id);
      if (credits === null) {
        return res.status(401).json({ message: 'User not found' });
      }
      if (credits < amount) {
        return res.status(402).json({
          message: 'Not enough credits',
          required: amount,
          available: credits,
        });
      }
      req.creditCost = amount;
      next();
    } catch (err) {
      console.error('requireCredits error:', err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  };
}

module.exports = requireCredits;
