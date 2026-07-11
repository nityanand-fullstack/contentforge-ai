// Lazy-loads the Razorpay checkout script. Resolves to true if Razorpay
// global is available, false if the script could not be loaded.

const SCRIPT_SRC = 'https://checkout.razorpay.com/v1/checkout.js';

let loadingPromise = null;

export function loadRazorpay() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (loadingPromise) return loadingPromise;

  loadingPromise = new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener('load', () => resolve(!!window.Razorpay));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve(!!window.Razorpay);
    s.onerror = () => {
      loadingPromise = null;
      resolve(false);
    };
    document.body.appendChild(s);
  });

  return loadingPromise;
}
