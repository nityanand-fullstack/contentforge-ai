import { Check, Minus } from 'lucide-react';
import { getPlanFeatures } from './planFeatures';

function PlanFeatureList({ plan }) {
  const features = getPlanFeatures(plan);
  return (
    <ul className="mt-4 space-y-1.5">
      {features.map((f) => (
        <li
          key={f.label}
          className={`flex items-center gap-2 text-[13px] ${
            f.included ? 'text-slate-700' : 'text-slate-400 line-through'
          }`}
        >
          <span
            className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full ${
              f.included
                ? 'bg-emerald-100 text-emerald-600'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {f.included ? (
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            ) : (
              <Minus className="h-2.5 w-2.5" strokeWidth={3} />
            )}
          </span>
          <span className="truncate">{f.label}</span>
        </li>
      ))}
    </ul>
  );
}

export default PlanFeatureList;
