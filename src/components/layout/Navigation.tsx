import type { ReactNode } from 'react';

interface NavItem {
  label: string;
  href: string;
}

interface NavigationProps {
  items: NavItem[];
  className?: string;
}

export default function Navigation({ items, className }: NavigationProps) {
  return null;
}
