import { Eye, Coins, Ban, CheckCircle2, Loader2 } from 'lucide-react';
import PlanBadge from './PlanBadge';
import UserStatusBadge from './UserStatusBadge';

function ActionButton({ title, onClick, disabled, variant, children }) {
  // variant: 'default' (slate hover), 'primary' (indigo hover), 'danger' (rose hover)
  const variants = {
    default:
      'hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900',
    primary:
      'hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700',
    danger:
      'hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition disabled:cursor-not-allowed disabled:opacity-60 ${
        variants[variant || 'default']
      }`}
    >
      {children}
    </button>
  );
}

function UserRow({ user, busy, onView, onToggleBlock, onEditCredits }) {
  const fullName = `${user.first_name || ''} ${user.last_name || ''}`.trim();
  const isBusyHere = busy === user.id;

  return (
    <tr className="border-b border-slate-100 last:border-b-0 transition hover:bg-slate-50/70">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-[11px] font-semibold text-white shadow-sm">
            {(user.first_name?.[0] || user.email?.[0] || 'U').toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-900">
              {user.email}
            </p>
            <p className="truncate text-xs text-slate-500">
              {fullName || `User #${user.id}`}
            </p>
          </div>
        </div>
      </td>
      <td className="px-5 py-3.5">
        <PlanBadge plan={user.plan} />
      </td>
      <td className="px-5 py-3.5">
        <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
          {user.credits}
        </span>
      </td>
      <td className="px-5 py-3.5">
        <UserStatusBadge blocked={user.is_blocked} />
      </td>
      <td className="px-5 py-3.5 text-right">
        <div className="inline-flex items-center gap-1">
          <ActionButton title="View details" onClick={() => onView(user)}>
            <Eye className="h-3.5 w-3.5" />
          </ActionButton>
          <ActionButton
            title="Edit credits"
            onClick={() => onEditCredits(user)}
            variant="primary"
          >
            <Coins className="h-3.5 w-3.5" />
          </ActionButton>
          <ActionButton
            title={user.is_blocked ? 'Unblock user' : 'Block user'}
            onClick={() => onToggleBlock(user)}
            disabled={isBusyHere}
            variant={user.is_blocked ? 'default' : 'danger'}
          >
            {isBusyHere ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : user.is_blocked ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <Ban className="h-3.5 w-3.5" />
            )}
          </ActionButton>
        </div>
      </td>
    </tr>
  );
}

export default UserRow;
