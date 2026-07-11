import { useEffect, useState } from 'react';
import { X, Loader2, Save, PlusCircle } from 'lucide-react';

function PlanFormModal({ mode, initial, onClose, onSubmit }) {
  const isEdit = mode === 'edit';
  const [form, setForm] = useState({
    code: initial?.code || '',
    name: initial?.name || '',
    price_rupees: initial ? String((initial.price_paise || 0) / 100) : '',
    credits: initial ? String(initial.credits ?? 0) : '',
    is_paid: initial ? !!initial.is_paid : true,
    is_active: initial ? !!initial.is_active : true,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!isEdit) {
      const c = form.code.trim().toLowerCase();
      if (!c) e.code = 'Code is required';
      else if (!/^[a-z0-9][a-z0-9_-]{1,31}$/.test(c)) {
        e.code =
          'Code must be 2–32 chars: lowercase letters, digits, _ or -';
      }
    }
    if (!form.name.trim()) e.name = 'Name is required';
    if (form.name.length > 64) e.name = 'Name must be ≤64 characters';

    const rupees = Number(form.price_rupees);
    if (!Number.isFinite(rupees) || rupees < 0) {
      e.price_rupees = 'Price must be 0 or a positive number';
    }

    const cr = Number(form.credits);
    if (!Number.isInteger(cr) || cr < 0) {
      e.credits = 'Credits must be a non-negative integer';
    }
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    setServerError('');
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        price_paise: Math.round(Number(form.price_rupees) * 100),
        credits: Math.floor(Number(form.credits)),
        is_paid: !!form.is_paid,
        is_active: !!form.is_active,
      };
      if (!isEdit) payload.code = form.code.trim().toLowerCase();
      await onSubmit(payload);
    } catch (err) {
      setServerError(
        err?.response?.data?.message ||
          err?.message ||
          'Could not save plan. Try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <form
        onSubmit={handleSubmit}
        className="relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              {isEdit ? (
                <Save className="h-4 w-4" />
              ) : (
                <PlusCircle className="h-4 w-4" />
              )}
            </span>
            <h3 className="text-base font-semibold text-slate-900">
              {isEdit ? `Edit ${initial.name}` : 'New plan'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="space-y-4">
            <Field
              label="Code"
              hint={
                isEdit
                  ? 'Code is immutable once created.'
                  : 'Used in API and stored on every transaction. Cannot be changed later.'
              }
              error={errors.code}
            >
              <input
                type="text"
                value={form.code}
                disabled={isEdit}
                onChange={(e) =>
                  update('code', e.target.value.toLowerCase())
                }
                placeholder="e.g. starter"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500"
              />
            </Field>

            <Field label="Name" error={errors.name}>
              <input
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g. Starter"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </Field>

            <Field
              label="Price (₹)"
              hint="0 for free plans. Stored in paise on the backend."
              error={errors.price_rupees}
            >
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
                  ₹
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price_rupees}
                  onChange={(e) => update('price_rupees', e.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-7 pr-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </Field>

            <Field
              label="Credits granted"
              hint="Added to user's balance when they buy this plan."
              error={errors.credits}
            >
              <input
                type="number"
                min="0"
                step="1"
                value={form.credits}
                onChange={(e) => update('credits', e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <ToggleField
                label="Paid plan"
                hint="Requires payment"
                checked={form.is_paid}
                onChange={(v) => update('is_paid', v)}
              />
              <ToggleField
                label="Active"
                hint="Show to users"
                checked={form.is_active}
                onChange={(v) => update('is_active', v)}
              />
            </div>

            {serverError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {serverError}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving…
              </>
            ) : isEdit ? (
              <>
                <Save className="h-4 w-4" />
                Save changes
              </>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" />
                Create plan
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, hint, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p className="mt-1 text-xs text-rose-600">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
}

function ToggleField({ label, hint, checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition ${
        checked
          ? 'border-indigo-300 bg-indigo-50 ring-1 ring-inset ring-indigo-100'
          : 'border-slate-200 bg-white hover:bg-slate-50'
      }`}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-900">{label}</span>
        <span
          className={`flex h-5 w-9 items-center rounded-full p-0.5 transition ${
            checked ? 'bg-indigo-500' : 'bg-slate-300'
          }`}
        >
          <span
            className={`h-4 w-4 rounded-full bg-white shadow transition ${
              checked ? 'translate-x-4' : 'translate-x-0'
            }`}
          />
        </span>
      </div>
      {hint && <span className="mt-0.5 text-[11px] text-slate-500">{hint}</span>}
    </button>
  );
}

export default PlanFormModal;
