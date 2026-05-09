export interface SegmentedControlOption {
  label: string;
  value: string;
  shortcutKey?: string;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange: (value: string) => void;
}
