export interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  color: string;
  bgColor: string;
  darkBg: string;
  description?: string;
}

export interface StatCardAdminProps {
  label: string;
  value: string | number;
  icon: string;
  gradient: string;
  description?: string;
}

export interface QuickLinkProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  accent?: string;
  badge?: string | number;
  badgeColor?: string;
}
