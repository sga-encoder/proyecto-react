import React from "react";

// --- FormGrid: Organiza inputs dinámicamente ---
interface FormGridProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Componente que organiza los hijos en una cuadrícula.
 * Si hay un solo hijo, ocupa todo el espacio.
 * Si hay más de uno, se dividen en columnas (por defecto 2 en desktop).
 */
export const FormGrid: React.FC<FormGridProps> = ({ children, className = "" }) => {
  const childrenCount = React.Children.count(children);
  
  return (
    <div className={`grid gap-4 ${
      childrenCount === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
    } ${className}`}>
      {children}
    </div>
  );
};

// --- FormTabs: Switcher de pestañas/páginas ---
interface Tab {
  label: string;
  value: string;
}

interface FormTabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (value: string) => void;
}

/**
 * Componente superior con botones que cambian el valor activo.
 */
export const FormTabs: React.FC<FormTabsProps> = ({ tabs, activeTab, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2 p-1 mb-6 bg-gray-100 rounded-xl dark:bg-white/[0.05]">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`flex-1 px-4 py-2 text-sm font-medium transition-all rounded-lg ${
            activeTab === tab.value
              ? "bg-white text-gray-800 shadow-sm dark:bg-gray-800 dark:text-white"
              : "text-gray-500 hover:text-gray-700 hover:bg-white/50 dark:text-gray-400 dark:hover:text-gray-300"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

// --- FormStep: Contenedor de contenido para una pestaña específica ---
interface FormStepProps {
  value: string;
  activeTab: string;
  children: React.ReactNode;
}

export const FormStep: React.FC<FormStepProps> = ({ value, activeTab, children }) => {
  if (value !== activeTab) return null;
  return <div className="space-y-6 animate-fadeIn">{children}</div>;
};

// --- MultiStepForm: Componente principal que coordina todo ---
interface MultiStepFormProps {
  children: React.ReactNode;
  activeTab: string;
}

export const MultiStepForm: React.FC<MultiStepFormProps> = ({ children, activeTab }) => {
  return (
    <div className="w-full">
      {/* Filtramos los hijos para pasarles la prop activeTab si son FormStep */}
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === FormStep) {
          return React.cloneElement(child as React.ReactElement<any>, { activeTab });
        }
        return child;
      })}
    </div>
  );
};
