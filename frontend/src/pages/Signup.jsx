import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2 } from 'lucide-react';
import AuthShell from '../components/auth/AuthShell';
import FormField from '../components/auth/FormField';
import { signup } from '../api/auth';

const useCases = ['Content Creator', 'Student', 'Coaching Institute'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm: '',
    phone: '',
    use_case: '',
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.first_name.trim()) e.first_name = 'First name is required';
    if (!form.last_name.trim()) e.last_name = 'Last name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!EMAIL_RE.test(form.email.trim())) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'At least 8 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    if (!form.terms) e.terms = 'You must accept the terms to continue';
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setServerError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    try {
      await signup({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        phone: form.phone.trim() || undefined,
        use_case: form.use_case || undefined,
      });
      navigate('/dashboard');
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        'Could not create account. Try again.';
      setServerError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start free with 10 credits — no credit card required."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-medium text-violet-300 hover:text-violet-200"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="First name"
            placeholder="Ada"
            autoComplete="given-name"
            value={form.first_name}
            onChange={(e) => update('first_name', e.target.value)}
            error={errors.first_name}
          />
          <FormField
            label="Last name"
            placeholder="Lovelace"
            autoComplete="family-name"
            value={form.last_name}
            onChange={(e) => update('last_name', e.target.value)}
            error={errors.last_name}
          />
        </div>

        <FormField
          label="Email"
          type="email"
          placeholder="ada@contentforge.app"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          error={errors.email}
        />

        <FormField
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          error={errors.password}
        />

        <FormField
          label="Confirm password"
          type="password"
          placeholder="Re-enter password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={(e) => update('confirm', e.target.value)}
          error={errors.confirm}
        />

        <FormField
          label="Phone (optional)"
          type="tel"
          placeholder="+1 555 0100"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
        />

        <div>
          <label className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Use case (optional)
          </label>
          <div className="relative mt-1.5">
            <select
              value={form.use_case}
              onChange={(e) => update('use_case', e.target.value)}
              className="w-full appearance-none rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none transition focus:border-violet-400/40 focus:bg-white/[0.05] focus:ring-2 focus:ring-violet-500/20"
            >
              <option value="" className="bg-[#0b0a14]">
                Select a use case
              </option>
              {useCases.map((u) => (
                <option key={u} value={u} className="bg-[#0b0a14]">
                  {u}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400">
              ▾
            </span>
          </div>
        </div>

        <label className="flex items-start gap-2.5 pt-1">
          <input
            type="checkbox"
            checked={form.terms}
            onChange={(e) => update('terms', e.target.checked)}
            className="mt-0.5 h-4 w-4 cursor-pointer rounded border-white/20 bg-white/5 text-violet-500 focus:ring-violet-500"
          />
          <span className="text-xs text-slate-400">
            I agree to the{' '}
            <a href="#" className="text-violet-300 hover:text-violet-200">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-violet-300 hover:text-violet-200">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.terms ? (
          <p className="-mt-2 text-xs text-red-400">{errors.terms}</p>
        ) : null}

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
              Creating account…
            </>
          ) : (
            <>
              Create account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>
    </AuthShell>
  );
}

export default Signup;
