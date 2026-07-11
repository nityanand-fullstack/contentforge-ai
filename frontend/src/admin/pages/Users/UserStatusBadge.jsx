function UserStatusBadge({ blocked }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium ${
        blocked
          ? 'border-rose-200 bg-rose-50 text-rose-700'
          : 'border-slate-200 bg-white text-slate-600'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          blocked ? 'bg-rose-500' : 'bg-emerald-500'
        }`}
      />
      {blocked ? 'Blocked' : 'Active'}
    </span>
  );
}

export default UserStatusBadge;
