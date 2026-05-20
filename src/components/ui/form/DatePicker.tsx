import { useEffect, useMemo, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import Label from "./Label";
import { CalenderIcon } from "../../../icons";
import Hook = flatpickr.Options.Hook;
import DateOption = flatpickr.Options.DateOption;
import ShortcutHint from "../../common/ShortcutHint";
import { useKeyboard } from "../../../hooks/useKeyboard";

import { Scope } from "../../../models/context/KeyboardContext";

type PropsType = {
  id: string;
  mode?: "single" | "multiple" | "range" | "time";
  onChange?: Hook | Hook[];
  defaultDate?: DateOption;
  label?: string;
  placeholder?: string;
  shortcutKey?: string;
  scope?: Scope;
};

export default function DatePicker({
  id,
  mode,
  onChange,
  label,
  defaultDate,
  placeholder,
  shortcutKey,
  scope,
}: PropsType) {
  const inputRef = useRef<HTMLInputElement>(null);
  const flatpickrInstance = useRef<flatpickr.Instance | null>(null);

  const dateShortcuts = useMemo(() => {
    if (!shortcutKey) return {};
    return {
      [`focus-date-${shortcutKey}`]: {
        key: shortcutKey,
        mod: true,
        alt: true,
        // Siempre "global" para evitar que el scope del formulario
        // interfiera con la apertura/cierre de flatpickr
        scope: "global" as const,
        description: `Enfocar ${label || placeholder || "selector de fecha"}`,
        handler: () => {
          setTimeout(() => {
            flatpickrInstance.current?.open();
          }, 50);
        },
      },
    };
  }, [shortcutKey, label, placeholder]);

  useKeyboard({
    shortcuts: dateShortcuts,
  });

  useEffect(() => {
    if (inputRef.current) {
      flatpickrInstance.current = flatpickr(inputRef.current, {
        mode: mode || "single",
        static: true,
        monthSelectorType: "static",
        dateFormat: "Y-m-d",
        defaultDate,
        prevArrow: '<svg class="fill-current" width="7" height="11" viewBox="0 0 7 11"><path d="M5.4 10.8l1.4-1.4-4-4 4-4L5.4 0 0 5.4z" /></svg>',
        nextArrow: '<svg class="fill-current" width="7" height="11" viewBox="0 0 7 11"><path d="M1.4 10.8L0 9.4l4-4-4-4L1.4 0l5.4 5.4z" /></svg>',
        onOpen: (_selectedDates, _dateStr, instance) => {
          setTimeout(() => {
            instance.calendarContainer.classList.add("flatpickr-centered-modal");
          }, 0);
        },
      });
    }

    return () => {
      flatpickrInstance.current?.destroy();
    };
  }, [mode, defaultDate]);

  // Efecto separado para actualizar onChange dinámicamente sin reinicializar flatpickr
  useEffect(() => {
    if (flatpickrInstance.current && onChange) {
      flatpickrInstance.current.set("onChange", onChange);
    }
  }, [onChange]);

  return (
    <div className="w-full relative">
      <style>{`
        .flatpickr-calendar.flatpickr-centered-modal {
          position: fixed !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
          z-index: 999999 !important;
          margin: 0 !important;
          /* Ancho fijo para evitar que ocupe todo el contenedor */
          width: 307.875px !important;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
          border-radius: 8px !important;
        }
        
        .flatpickr-calendar.flatpickr-centered-modal::before,
        .flatpickr-calendar.flatpickr-centered-modal::after {
          display: none !important;
        }
      `}</style>
      
      {label && (
        <div className="flex items-center gap-2 mb-1.5">
          <Label htmlFor={id} className="!mb-0">{label}</Label>
          {shortcutKey && (
            <ShortcutHint shortcutKey={shortcutKey} scope={scope || "global"} className="!static !pl-1.5 !m-0" />
          )}
        </div>
      )}

      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          placeholder={placeholder}
          readOnly 
          className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30  bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700  dark:focus:border-brand-800"
        />

        <span className="absolute -translate-y-1/2 right-4 top-1/2">
          <CalenderIcon className="text-gray-500 dark:text-gray-400 size-5" />
        </span>
      </div>
    </div>
  );
}
