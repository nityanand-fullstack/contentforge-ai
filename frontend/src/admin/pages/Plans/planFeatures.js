// Credit costs mirror backend/controllers/generateController.js
export const TEXT_CREDIT_COST = 1;
export const IMAGE_CREDIT_COST = 2;

// Per-plan feature bullets used in the admin card. We key on the plan
// `code` so the seed plans (free/pro/premium) get a curated list, and
// any admin-created plan falls back to a sensible generic set.
const PLAN_FEATURES = {
  free: [
    { label: 'Text generation (all platforms)', included: true },
    { label: 'Basic image styles', included: true },
    { label: 'Standard generation speed', included: true },
    { label: 'Priority queue', included: false },
    { label: 'Premium image styles', included: false },
    { label: 'Email support', included: false },
  ],
  pro: [
    { label: 'Text generation (all platforms)', included: true },
    { label: 'All image styles unlocked', included: true },
    { label: 'Priority generation queue', included: true },
    { label: 'Auto prompt enhancement', included: true },
    { label: 'Email support', included: true },
    { label: 'Dedicated success manager', included: false },
  ],
  premium: [
    { label: 'Everything in Pro', included: true },
    { label: 'Highest priority queue', included: true },
    { label: 'Premium image models', included: true },
    { label: 'Bulk generation', included: true },
    { label: 'Priority email + chat support', included: true },
    { label: 'Dedicated success manager', included: true },
  ],
};

const GENERIC_FEATURES = [
  { label: 'Text generation', included: true },
  { label: 'Image generation', included: true },
  { label: 'Generation history', included: true },
  { label: 'Admin-managed credits', included: true },
];

export function getPlanFeatures(plan) {
  const code = (plan?.code || '').toLowerCase();
  return PLAN_FEATURES[code] || GENERIC_FEATURES;
}

// Derived stats shown on the card so admins can see what a plan
// actually buys in plain terms (texts/images, ₹ per credit).
export function getPlanStats(plan) {
  const credits = Number(plan?.credits) || 0;
  const pricePaise = Number(plan?.price_paise) || 0;
  const approxTexts = Math.floor(credits / TEXT_CREDIT_COST);
  const approxImages = Math.floor(credits / IMAGE_CREDIT_COST);
  const pricePerCreditPaise =
    credits > 0 && pricePaise > 0 ? pricePaise / credits : 0;
  return {
    credits,
    approxTexts,
    approxImages,
    pricePerCreditPaise,
  };
}

export function formatINR(paise, { decimals = 'auto' } = {}) {
  if (!paise) return 'Free';
  const rupees = paise / 100;
  if (decimals === 'auto') {
    return `₹${rupees.toLocaleString('en-IN', {
      minimumFractionDigits: rupees % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `₹${rupees.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}
