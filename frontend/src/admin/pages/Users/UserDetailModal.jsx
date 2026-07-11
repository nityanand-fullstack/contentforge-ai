import { useEffect } from 'react';
import { X, Mail, Phone, Calendar, Briefcase, Coins } from 'lucide-react';
import PlanBadge from './PlanBadge';
import UserStatusBadge from './UserStatusBadge';

function formatDate(d) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return '—';
  }
}

function Field({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500">
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <div className="mt-0.5 break-words text-sm text-slate-900">
          {children}
        </div>
      </div>
    </div>
  );
}

function UserDetailModal({ user, onClose }) {
  useEffect(() => {
    if (!user) return;
    function onKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [user, onClose]);

  if (!user) return null;

  const fullName =
    `${user.first_name || ''} ${user.last_name || ''}`.trim() || '—';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-sm font-semibold text-white shadow-sm">
              {(user.first_name?.[0] || user.email?.[0] || 'U').toUpperCase()}
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">
                {fullName}
              </p>
              <p className="text-xs text-slate-500">User #{user.id}</p>
            </div>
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

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="mb-2 flex items-center gap-2">
            <PlanBadge plan={user.plan} />
            <UserStatusBadge blocked={user.is_blocked} />
          </div>

          <div className="divide-y divide-slate-100">
            <Field icon={Mail} label="Email">
              {user.email}
            </Field>
            <Field icon={Phone} label="Phone">
              {user.phone || '—'}
            </Field>
            <Field icon={Briefcase} label="Use case">
              {user.use_case || '—'}
            </Field>
            <Field icon={Coins} label="Credits">
              <span className="font-mono font-semibold tabular-nums">
                {user.credits}
              </span>
            </Field>
            <Field icon={Calendar} label="Joined">
              {formatDate(user.created_at)}
            </Field>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserDetailModal;
