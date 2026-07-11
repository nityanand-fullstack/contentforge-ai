const Razorpay = require('razorpay');

let _instance = null;

function getRazorpay() {
  if (_instance) return _instance;
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    throw new Error(
      'Razorpay keys missing. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env'
    );
  }
  _instance = new Razorpay({ key_id, key_secret });
  return _instance;
}

module.exports = { getRazorpay };
