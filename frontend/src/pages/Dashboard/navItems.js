import {
  LayoutDashboard,
  FileText,
  Image as ImageIcon,
  History as HistoryIcon,
  Zap,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'text', label: 'Generate Text', icon: FileText, cost: 1 },
  { id: 'image', label: 'Generate Image', icon: ImageIcon, cost: 2 },
  { id: 'history', label: 'History', icon: HistoryIcon },
  { id: 'upgrade', label: 'Upgrade Plan', icon: Zap, highlight: true },
];
