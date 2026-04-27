import { useState } from "react";
import Label from "../Label";

interface CountryCode {
  code: string;
  label: string;
}

interface PhoneInputProps {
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

const PhoneInput: React.FC<PhoneInputProps> = ({
  countries,
  placeholder = "+1 (555) 000-0000",
  onChange,
  selectPosition = "start", // Default position is 'start'
  label,
  id,
  name,
  disabled = false,
  error = false,
  hint,
  className = "",
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>("US");
  const [phoneNumber, setPhoneNumber] = useState<string>("+1");

  const countryCodes: Record<string, string> = countries.reduce(
    (acc, { code, label }) => ({ ...acc, [code]: label }),
    {}
  );

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCountry = e.target.value;
    setSelectedCountry(newCountry);
    setPhoneNumber(countryCodes[newCountry]);
    if (onChange) {
      onChange(countryCodes[newCountry]);
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPhoneNumber = e.target.value;
    setPhoneNumber(newPhoneNumber);
    if (onChange) {
      onChange(newPhoneNumber);
    }
  };

  let inputClasses = `dark:bg-dark-900 h-11 w-full ${
    selectPosition === "start" ? "pl-[84px]" : "pr-[84px]"
  } rounded-lg border appearance-none py-3 px-4 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 ${className}`;

  if (disabled) {
    inputClasses += ` text-gray-500 border-gray-300 opacity-40 bg-gray-100 cursor-not-allowed dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700`;
  } else if (error) {
    inputClasses += ` border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:text-error-400 dark:border-error-500 dark:focus:border-error-800`;
  } else {
    inputClasses += ` bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:focus:border-brand-800`;
  }

  return (
    <div className="w-full">
      {label && <Label>{label}</Label>}
      <div className="relative flex">
        {/* Dropdown position: Start */}
        {selectPosition === "start" && (
          <div className="absolute">
            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              disabled={disabled}
              className={`appearance-none bg-none rounded-l-lg border-0 border-r py-3 pl-3.5 pr-8 leading-tight text-gray-700 focus:outline-hidden focus:ring-3 dark:text-gray-400 ${
                disabled
                  ? "border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800 opacity-40 cursor-not-allowed"
                  : "border-gray-200 bg-transparent focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-800"
              }`}
            >
              {countries.map((country) => (
                <option
                  key={country.code}
                  value={country.code}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {country.code}
                </option>
              ))}
            </select>
            <div className={`absolute inset-y-0 flex items-center pointer-events-none bg-none right-3 ${disabled ? "text-gray-400 opacity-40" : "text-gray-700 dark:text-gray-400"}`}>
              <svg
                className="stroke-current"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}

        {/* Input field */}
        <input
          type="tel"
          id={id}
          name={name}
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          placeholder={placeholder}
          disabled={disabled}
          className={inputClasses}
        />

        {/* Dropdown position: End */}
        {selectPosition === "end" && (
          <div className="absolute right-0">
            <select
              value={selectedCountry}
              onChange={handleCountryChange}
              disabled={disabled}
              className={`appearance-none bg-none rounded-r-lg border-0 border-l py-3 pl-3.5 pr-8 leading-tight text-gray-700 focus:outline-hidden focus:ring-3 dark:text-gray-400 ${
                disabled
                  ? "border-gray-300 bg-gray-100 dark:border-gray-700 dark:bg-gray-800 opacity-40 cursor-not-allowed"
                  : "border-gray-200 bg-transparent focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-800"
              }`}
            >
              {countries.map((country) => (
                <option
                  key={country.code}
                  value={country.code}
                  className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
                >
                  {country.code}
                </option>
              ))}
            </select>
            <div className={`absolute inset-y-0 flex items-center pointer-events-none right-3 ${disabled ? "text-gray-400 opacity-40" : "text-gray-700 dark:text-gray-400"}`}>
              <svg
                className="stroke-current"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>
      {hint && (
        <p className={`mt-2 text-sm ${error ? "text-error-500" : "text-gray-500 dark:text-gray-400"}`}>
          {hint}
        </p>
      )}
    </div>
  );
};

export default PhoneInput;
