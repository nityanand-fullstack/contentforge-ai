const userModel = require('../models/userModel');

exports.me = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json({ user });
  } catch (err) {
    console.error('me error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
