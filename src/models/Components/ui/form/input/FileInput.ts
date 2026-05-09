export interface FileInputProps {
  label?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
