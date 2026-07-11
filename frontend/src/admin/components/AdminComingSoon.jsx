import { Construction } from 'lucide-react';

function AdminComingSoon({ section, hint }) {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30">
          <Construction className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-xl font-semibold text-slate-900">
          {section} — coming soon
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          {hint || 'This section will be implemented in an upcoming step.'}
        </p>
      </div>
    </div>
  );
}

export default AdminComingSoon;
