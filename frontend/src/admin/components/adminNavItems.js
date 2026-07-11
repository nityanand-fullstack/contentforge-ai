import {
  LayoutDashboard,
  Users,
  CreditCard,
  Receipt,
  Sparkles,
} from 'lucide-react';

export const ADMIN_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { id: 'users', label: 'Users', icon: Users, path: '/admin/users' },
  { id: 'plans', label: 'Plans', icon: CreditCard, path: '/admin/plans' },
  {
    id: 'transactions',
    label: 'Transactions',
    icon: Receipt,
    path: '/admin/transactions',
  },
  {
    id: 'generations',
    label: 'Generations',
    icon: Sparkles,
    path: '/admin/generations',
  },
];
