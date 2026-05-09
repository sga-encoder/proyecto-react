export interface CountryCode {
  code: string;
  label: string;
}

export interface PhoneInputProps {
  countries: CountryCode[];
  placeholder?: string;
  onChange?: (phoneNumber: string) => void;
  selectPosition?: "start" | "end";
  label?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  error?: boolean;
  hint?: string;
  className?: string;
}
