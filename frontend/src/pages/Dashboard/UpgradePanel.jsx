import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import PlanCard from './PlanCard';
import { fetchPlans, createOrder, verifyPayment } from '../../api/payment';
import { loadRazorpay } from '../../utils/loadRazorpay';

function UpgradePanel({ user, onUserUpdate }) {
  const [plans, setPlans] = useState([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [busyCode, setBusyCode] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const items = await fetchPlans();
        if (!cancelled) setPlans(items);
      } catch (err) {
        if (!cancelled) {
          setError(
            err?.response?.data?.message || 'Could not load plans'
          );
        }
      } finally {
        if (!cancelled) setLoadingPlans(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUpgrade(plan) {
    setError('');
    setSuccess('');
    setBusyCode(plan.code);

    try {
      const ok = await loadRazorpay();
      if (!ok) {
        setError('Could not load Razorpay. Check your internet connection.');
        setBusyCode(null);
        return;
      }

      const order = await createOrder(plan.code);

      const options = {
        key: order.key_id,
        amount: order.amount,
        currency: order.currency,
        name: 'ContentForge',
        description: `${plan.name} plan — ${plan.credits} credits`,
        order_id: order.order_id,
        prefill: {
          name: user
            ? `${user.first_name || ''} ${user.last_name || ''}`.trim()
            : '',
          email: user?.email || '',
          contact: user?.phone || '',
        },
        theme: { color: '#6366f1' },
        handler: async (response) => {
          try {
            const result = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            setSuccess(
              `Welcome to ${plan.name}! ${plan.credits} credits added.`
            );
            if (result.user) onUserUpdate(result.user);
          } catch (err) {
            setError(
              err?.response?.data?.message ||
                'Payment verification failed. If money was deducted, contact support.'
            );
          } finally {
            setBusyCode(null);
          }
        },
        modal: {
          ondismiss: () => setBusyCode(null),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setError(
          resp?.error?.description || 'Payment failed. Please try again.'
        );
        setBusyCode(null);
      });
      rzp.open();
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Could not start payment. Try again.'
      );
      setBusyCode(null);
    }
  }

  const currentPlan = user?.plan || 'free';

  return (
    <div className="mx-auto max-w-5xl">
      <SectionHeader
        title="Upgrade your plan"
        subtitle="Buy more credits with a one-time payment. Secure checkout via Razorpay."
      />

      {error && (
        <div className="mb-5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertTriangle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {loadingPlans ? (
        <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white py-16">
          <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
          <span className="ml-2 text-sm text-slate-500">Loading plans...</span>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.code}
              plan={plan}
              isCurrent={plan.code === currentPlan}
              isLoading={busyCode === plan.code}
              disabled={busyCode !== null && busyCode !== plan.code}
              onUpgrade={handleUpgrade}
            />
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-500">
        Payments are processed securely by Razorpay. Test mode? Use card{' '}
        , any future expiry, any CVV.
      </p>
    </div>
  );
}

export default UpgradePanel;
