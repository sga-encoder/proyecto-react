import { FC } from "react";
import Label from "../Label";

interface FileInputProps {
  label?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const FileInput: FC<FileInputProps> = ({ 
  label, 
  id, 
  name, 
  disabled = false, 
  className, 
  onChange 
}) => {
  return (
    <div className="w-full">
      {label && <Label>{label}</Label>}
      <div className="relative">
        <input
          type="file"
          id={id}
          name={name}
          disabled={disabled}
          className={`focus:border-ring-brand-300 h-11 w-full overflow-hidden rounded-lg border border-gray-300 bg-transparent text-sm text-gray-500 shadow-theme-xs transition-colors file:mr-5 file:border-collapse file:cursor-pointer file:rounded-l-lg file:border-0 file:border-r file:border-solid file:border-gray-200 file:bg-gray-50 file:py-3 file:pl-3.5 file:pr-3 file:text-sm file:text-gray-700 placeholder:text-gray-400 hover:file:bg-gray-100 focus:outline-hidden focus:file:ring-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:text-white/90 dark:file:border-gray-800 dark:file:bg-white/[0.03] dark:file:text-gray-400 dark:placeholder:text-gray-400 disabled:cursor-not-allowed disabled:opacity-50 ${className || ""}`}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default FileInput;
