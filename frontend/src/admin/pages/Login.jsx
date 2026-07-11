import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell';
import FormField from '../../components/auth/FormField';
import { adminLogin } from '../api/auth';

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setServerError('');
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    try {
      await adminLogin({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      navigate('/admin');
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Could not sign in. Try again.';
      setServerError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Admin sign in"
      subtitle="Restricted access. Use your admin credentials."
      footer={
        <>
          Not an admin?{' '}
          <Link
            to="/login"
            className="font-medium text-violet-300 hover:text-violet-200"
          >
            Go to user login
          </Link>
        </>
      }
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
        <ShieldCheck className="h-3.5 w-3.5" />
        Admin console
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <FormField
          label="Email"
          type="email"
          placeholder="admin@contentforge.app"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          error={errors.email}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="Admin password"
          autoComplete="current-password"
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          error={errors.password}
        />

        {serverError ? (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            {serverError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-900 shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_20px_40px_-20px_rgba(255,255,255,0.4)] transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in…
            </>
          ) : (
            <>
              Sign in to admin
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}

export default AdminLogin;
