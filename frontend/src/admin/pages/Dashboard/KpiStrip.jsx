import { Users, UserCheck, IndianRupee, Sparkles } from 'lucide-react';
import KpiCard from './KpiCard';

function formatINR(paise) {
  if (!paise) return '₹0';
  const rupees = paise / 100;
  if (rupees >= 100000) {
    return `₹${(rupees / 100000).toFixed(2)}L`;
  }
  if (rupees >= 1000) {
    return `₹${(rupees / 1000).toFixed(1)}K`;
  }
  return `₹${rupees.toFixed(0)}`;
}

function KpiStrip({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        label="Total users"
        value={stats.totalUsers}
        hint="all-time signups"
        accent="indigo"
        icon={Users}
      />
      <KpiCard
        label="Active users"
        value={stats.activeUsers}
        hint="generated in last 7 days"
        accent="emerald"
        icon={UserCheck}
      />
      <KpiCard
        label="Revenue this month"
        value={formatINR(stats.revenueMonthPaise)}
        hint="paid transactions"
        accent="amber"
        icon={IndianRupee}
      />
      <KpiCard
        label="Total generations"
        value={stats.totalGenerations}
        hint="text + images"
        accent="rose"
        icon={Sparkles}
      />
    </div>
  );
}

export default KpiStrip;
