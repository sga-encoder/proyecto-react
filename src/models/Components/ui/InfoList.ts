export interface InfoItem {
  label: string;
  value: React.ReactNode;
  capitalize?: boolean;
}

export interface InfoListProps {
  items: (InfoItem | null | undefined)[];
}
