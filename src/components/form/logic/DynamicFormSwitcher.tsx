import React, { useState } from "react";
import TypeSwitcher from "./TypeSwitcher";
import FormSection from "../core/FormSection";
import { useKeyboard } from "../../../hooks/useKeyboard";
import { DynamicFormSwitcherProps } from "../../../models/Components/form/logic/DynamicFormSwitcher";
import Box from "../../ui/layout/Box";
import { cn } from "../../ui/utils/propMapper";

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

  const switcherShortcuts = React.useMemo(() => {
    const sc: Record<string, any> = {};
    options.forEach((opt, idx) => {
      // Usamos los números 1, 2, 3... como atajo
      const keyStr = (idx + 1).toString();
      sc[`switcher-${label}-${idx}`] = {
        key: keyStr,
        mod: true,
        alt: true,
        scope: "form" as const,
        description: `Seleccionar ${opt.label}`,
        handler: () => handleChange(opt.value)
      };
      (opt as any)._shortcutKey = keyStr;
    });
    return sc;
  }, [options, label, currentValue]);

  useKeyboard({ shortcuts: switcherShortcuts });

  return (
    <Box w="full">
      {/* 1. Selector visual de botones */}
      <TypeSwitcher 
        label={label}
        options={options.map((opt) => ({ label: opt.label, value: opt.value, shortcutKey: (opt as any)._shortcutKey }))}
        value={currentValue}
        onChange={handleChange}
        error={error}
      />
      
      {/* 2. Área de renderizado dinámico del componente */}
      <Box mt={6} pt={6} borderTop className={cn("animate-fadeIn transition-all duration-300")}>
        {selectedOption ? (
          <>
            {selectedOption.sections ? (
              <FormSection sections={selectedOption.sections} />
            ) : (
              selectedOption.form
            )}
          </>
        ) : null}
      </Box>
    </Box>
  );
};

export default DynamicFormSwitcher;
