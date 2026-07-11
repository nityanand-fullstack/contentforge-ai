import { FileText, ImageIcon, Coins, IndianRupee } from 'lucide-react';
import { getPlanStats, formatINR } from './planFeatures';

function Stat({ icon: Icon, value, label, accent }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/60 px-2.5 py-2">
      <span
        className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md ${accent}`}
      >
        <Icon className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold leading-tight text-slate-900">
          {value}
        </p>
        <p className="truncate text-[10.5px] uppercase tracking-wider text-slate-500">
          {label}
        </p>
      </div>
    </div>
  );
}

function PlanStats({ plan }) {
  const { credits, approxTexts, approxImages, pricePerCreditPaise } =
    getPlanStats(plan);
  const isPaid = !!plan.is_paid;

  return (
    <div className="mt-3 grid grid-cols-2 gap-2">
      <Stat
        icon={Coins}
        value={credits.toLocaleString('en-IN')}
        label="Credits"
        accent="bg-indigo-50 text-indigo-600"
      />
      <Stat
        icon={IndianRupee}
        value={
          isPaid && pricePerCreditPaise
            ? `${formatINR(pricePerCreditPaise, { decimals: 2 })}/credit`
            : 'Included'
        }
        label="Unit price"
        accent="bg-amber-50 text-amber-600"
      />
      <Stat
        icon={FileText}
        value={`≈ ${approxTexts.toLocaleString('en-IN')}`}
        label="Text posts"
        accent="bg-sky-50 text-sky-600"
      />
      <Stat
        icon={ImageIcon}
        value={`≈ ${approxImages.toLocaleString('en-IN')}`}
        label="Images"
        accent="bg-fuchsia-50 text-fuchsia-600"
      />
    </div>
  );
}

export default PlanStats;
