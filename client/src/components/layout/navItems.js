import { BookOpen, Map as MapIcon, Building2, LayoutDashboard, MessageSquareText, Settings, Timer } from 'lucide-react';
import { NAV_ITEMS } from '../../utils/constants';

const ICONS = {
  Dashboard: LayoutDashboard,
  Journey: MapIcon,
  Companies: Building2,
  Practice: MessageSquareText,
  'Mock interview': Timer,
  Library: BookOpen,
  Settings,
};

export const NAV = NAV_ITEMS.map((item) => ({ ...item, icon: ICONS[item.label] }));
