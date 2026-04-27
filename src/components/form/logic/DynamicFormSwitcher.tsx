import React, { useState } from "react";
import TypeSwitcher from "./TypeSwitcher";
import FormSection from "../core/FormSection";

export interface FormOption {
  label: string;
  value: string;
  form?: React.ReactNode;
  sections?: any[][]; // FieldConfig[][]
}

interface DynamicFormSwitcherProps {
  options: FormOption[];
  label?: string;
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
}

/**
 * Componente que renderiza botones de selección y muestra dinámicamente
 * un formulario o componente diferente dependiendo del valor seleccionado.
 */
const DynamicFormSwitcher: React.FC<DynamicFormSwitcherProps> = ({
  options,
  label,
  defaultValue,
  value,
  onChange,
  error
}) => {
  // Manejo de estado interno en caso de que no sea controlado externamente
  const [internalValue, setInternalValue] = useState(defaultValue || options[0]?.value || "");
  
  const currentValue = value !== undefined ? value : internalValue;
  
  const handleChange = (val: string) => {
    setInternalValue(val);
    if (onChange) {
      onChange(val);
    }
  };

  const selectedOption = options.find((opt) => opt.value === currentValue);

  return (
    <div className="w-full">
      {/* 1. Selector visual de botones */}
      <TypeSwitcher 
        label={label}
        options={options.map(({ label, value }) => ({ label, value }))}
        value={currentValue}
        onChange={handleChange}
        error={error}
      />
      
      {/* 2. Área de renderizado dinámico del componente */}
      <div className="mt-6 pt-6 border-t border-gray-100 dark:border-white/[0.05] animate-fadeIn transition-all duration-300">
        {selectedOption ? (
          <>
            {selectedOption.sections ? (
              <FormSection sections={selectedOption.sections} />
            ) : (
              selectedOption.form
            )}
          </>
        ) : null}
      </div>
    </div>
  );
};

export default DynamicFormSwitcher;
