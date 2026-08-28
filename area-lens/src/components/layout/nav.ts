import {
  Bookmark,
  GitCompareArrows,
  LayoutDashboard,
  Map,
  Wand2,
  type LucideIcon,
} from 'lucide-react';

export type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
};

export const NAV: NavItem[] = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/explore', label: 'Explore', icon: Map },
  { to: '/compare', label: 'Compare', icon: GitCompareArrows },
  { to: '/recommendations', label: 'For you', icon: Wand2 },
  { to: '/saved', label: 'Saved', icon: Bookmark },
];
