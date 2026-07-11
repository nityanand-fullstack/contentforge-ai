import { Loader2, Users as UsersIcon } from 'lucide-react';
import UserRow from './UserRow';

function UsersTable({
  users,
  loading,
  busyId,
  onView,
  onToggleBlock,
  onEditCredits,
}) {
  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white py-20">
        <Loader2 className="h-5 w-5 animate-spin text-slate-400" />
        <span className="ml-2 text-sm text-slate-500">Loading users…</span>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-white px-6 py-20 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <UsersIcon className="h-4 w-4" />
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">No users found</p>
        <p className="mt-1 text-xs text-slate-500">
          Try a different search or wait for new sign-ups.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/60">
              <Th>User</Th>
              <Th>Plan</Th>
              <Th>Credits</Th>
              <Th>Status</Th>
              <Th align="right">Actions</Th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <UserRow
                key={u.id}
                user={u}
                busy={busyId}
                onView={onView}
                onToggleBlock={onToggleBlock}
                onEditCredits={onEditCredits}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th({ children, align = 'left' }) {
  return (
    <th
      className={`px-5 py-3 text-[10.5px] font-semibold uppercase tracking-wider text-slate-500 ${
        align === 'right' ? 'text-right' : 'text-left'
      }`}
    >
      {children}
    </th>
  );
}

export default UsersTable;
