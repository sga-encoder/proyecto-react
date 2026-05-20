import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";

 
// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────
 
import { Scope, ShortcutDefinition, KeyboardContextType } from "../models/context/KeyboardContext";

const KeyboardContext = createContext<KeyboardContextType | undefined>(undefined);

// ─────────────────────────────────────────────
// Componente Auxiliar: Widget de Atajos Flotante
// ─────────────────────────────────────────────
const ShortcutFloatingWidget = () => {
  const context = useContext(KeyboardContext);
  if (!context) return null;

  const { isShortcutMode, activeScope, shortcuts, isMac } = context;
  const modLabel = isMac ? "⌥ + ⌘" : "CTRL + ALT";

  // Filtramos y agrupamos los atajos que están disponibles en el scope actual o global
  const availableShortcuts = useMemo(() => {
    const list = Array.from(shortcuts.values()).filter(
      (s) => s.scope === activeScope || s.scope === "global"
    );

    const grouped: ShortcutDefinition[] = [];
    const selectRowItems: ShortcutDefinition[] = [];

    list.forEach((s) => {
      const desc = s.description.toLowerCase();
      if (desc.startsWith("select row ") || desc.startsWith("seleccionar fila ")) {
        selectRowItems.push(s);
      } else {
        grouped.push(s);
      }
    });

    if (selectRowItems.length > 0) {
      // Ordenar numéricamente por la tecla
      selectRowItems.sort((a, b) => a.key.localeCompare(b.key));
      const firstKey = selectRowItems[0].key;
      const lastKey = selectRowItems[selectRowItems.length - 1].key;
      const keyRangeLabel = firstKey === lastKey ? firstKey : `[${firstKey}-${lastKey}]`;
      const isEnglish = selectRowItems[0].description.toLowerCase().startsWith("select row");

      grouped.push({
        key: keyRangeLabel,
        scope: selectRowItems[0].scope,
        description: isEnglish 
          ? `Select row (${firstKey}-${lastKey})` 
          : `Seleccionar fila (${firstKey}-${lastKey})`,
        handler: () => {},
      });
    }

    // Ordenar: primero los de scope específico, luego los globales
    return grouped.sort((a, b) => {
      if (a.scope === activeScope && b.scope !== activeScope) return -1;
      if (a.scope !== activeScope && b.scope === activeScope) return 1;
      return a.key.localeCompare(b.key);
    });
  }, [shortcuts, activeScope]);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 rounded-2xl border transition-all duration-300 ease-in-out shadow-2xl ${
        isShortcutMode
          ? "hidden md:block bg-white/95 dark:bg-slate-950/95 border-brand-500/40 text-gray-900 dark:text-slate-100 ring-2 ring-brand-500/20 w-80 p-4"
          : "hidden md:flex bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-gray-200 dark:border-slate-800/80 text-gray-700 dark:text-slate-300 w-auto px-4 py-2.5 items-center justify-end gap-3 text-right"
      }`}
    >
      {isShortcutMode ? (
        <div className="flex flex-col gap-3 text-right items-stretch">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-2 flex-row-reverse">
            <div className="flex items-center gap-2 flex-row-reverse">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-500 dark:text-emerald-400 text-right">
                Panel de Atajos Activo
              </span>
            </div>
            <span className="text-[10px] bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded-md font-mono text-gray-500 dark:text-slate-400">
              Scope: {activeScope}
            </span>
          </div>

          <div className="max-h-60 overflow-y-auto pr-1 flex flex-col gap-2 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent">
            {availableShortcuts.length === 0 ? (
              <div className="text-xs text-gray-400 dark:text-slate-500 text-center py-2 font-medium">
                Sin atajos asignados en esta sección.
              </div>
            ) : (
              availableShortcuts.map((s, idx) => {
                const parts = [modLabel];
                if (s.shift) parts.push("SHIFT");
                parts.push(s.key.toUpperCase());
                const keyCombo = parts.join(" + ");

                return (
                  <div key={idx} className="flex items-center justify-between gap-4 bg-gray-50/50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-gray-100 dark:border-slate-800/60">
                    <span className="text-xs text-gray-700 dark:text-slate-300 font-medium text-left">{s.description}</span>
                    <span className="text-[10px] font-mono text-brand-500 dark:text-brand-400 font-bold shrink-0 text-right">{keyCombo}</span>
                  </div>
                );
              })
            )}
          </div>

          {availableShortcuts.length > 3 && (
            <div className="text-[9px] text-gray-400 dark:text-slate-500 text-right font-bold tracking-wider uppercase animate-pulse pt-2 border-t border-gray-100 dark:border-slate-800 flex items-center justify-end gap-1">
              <span>Desliza para ver más</span>
              <svg className="w-3 h-3 fill-current text-gray-400 dark:text-slate-500" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="flex flex-col text-right">
            <span className="text-[9px] text-gray-400 dark:text-slate-400 uppercase tracking-widest leading-none mb-1 font-extrabold">Panel de Control</span>
            <span className="text-xs font-bold text-gray-800 dark:text-slate-100">Presiona <span className="text-brand-500 dark:text-brand-400 font-extrabold">{modLabel}</span></span>
          </div>
          <span className="relative flex h-2 w-2">
            <span className="inline-flex rounded-full h-2 w-2 bg-gray-400 dark:bg-slate-600"></span>
          </span>
        </>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────
 
export const KeyboardProvider = ({ children }: { children: ReactNode }) => {
  const [scopeStack, setScopeStack] = useState<Scope[]>(["global"]);
  const activeScope = scopeStack[scopeStack.length - 1] || "global";
  const [isShortcutMode, setIsShortcutMode] = useState(false);

  const pushScope = useCallback((scope: Scope) => {
    setScopeStack((prev) => [...prev, scope]);
  }, []);

  const popScope = useCallback((scope: Scope) => {
    setScopeStack((prev) => {
      const idx = prev.lastIndexOf(scope);
      if (idx !== -1) {
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      }
      return prev;
    });
  }, []);

  const setScope = useCallback((scope: Scope) => {
    setScopeStack([scope]);
  }, []);
 
  // Usamos useRef para el Map de atajos para evitar re-renders
  // al registrar/desregistrar — el listener siempre lee la versión actual
  const shortcutsRef = useRef<Map<string, ShortcutDefinition>>(new Map());
 
  // Este estado sí causa re-render, pero solo lo usamos para el overlay de ayuda
  const [shortcuts, setShortcuts] = useState<Map<string, ShortcutDefinition>>(new Map());
 
  // Detecta la mod key según el sistema operativo
  const isMac = navigator.platform.toUpperCase().includes("MAC");
  const MOD = isMac ? "metaKey" : "ctrlKey";
 
  // ── Registrar un atajo ──────────────────────
  const register = useCallback((id: string, shortcut: ShortcutDefinition) => {
    const existing = shortcutsRef.current.get(id);
    // Solo actualizamos si es nuevo o si cambió alguna propiedad relevante para el overlay
    if (!existing || 
        existing.key !== shortcut.key || 
        existing.scope !== shortcut.scope || 
        existing.description !== shortcut.description) {
      shortcutsRef.current.set(id, shortcut);
      setShortcuts(new Map(shortcutsRef.current));
    } else {
      // Si solo cambió el handler, lo actualizamos en la ref sin disparar re-render
      shortcutsRef.current.set(id, shortcut);
    }
  }, []);
 
  // ── Desregistrar un atajo ───────────────────
  const unregister = useCallback((id: string) => {
    if (shortcutsRef.current.has(id)) {
      shortcutsRef.current.delete(id);
      setShortcuts(new Map(shortcutsRef.current));
    }
  }, []);
 
  // ── Listener global — UN SOLO useEffect ────
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isModPressed = e.ctrlKey || e.metaKey;
      const isAltPressed = e.altKey;

      if (isModPressed && isAltPressed) {
        setIsShortcutMode(true);
      } else {
        setIsShortcutMode(false);
      }

      // 1. Quitar el foco globalmente con Escape
      if (e.key === "Escape" && document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
        // Opcional: limpiar scope si queremos volver a global al escapar
        // setScope("global");
      }

      // Ignoramos eventos que vienen de inputs a menos que usen mod key
      const tag = (e.target as HTMLElement).tagName;
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(tag);
      const hasModKey = e[MOD as keyof KeyboardEvent] as boolean;
      const isModAndAlt = hasModKey && e.altKey;
 
      // Si el usuario está escribiendo y no usa la combinación, no hacemos nada
      if (isTyping && !isModAndAlt) return;


      // Buscamos atajos que coincidan
      let fallbackGlobalShortcut: any = null;

      for (const [_, shortcut] of shortcutsRef.current) {
        const targetKey = shortcut.key.toLowerCase();
        const pressedKey = e.key.toLowerCase();
        const pressedCode = e.code.toLowerCase();

        const expectedLetterCode = `key${targetKey}`;
        const expectedDigitCode = `digit${targetKey}`;
        
        const isLetterOrDigit = 
          (pressedCode === expectedDigitCode) || 
          (pressedCode === expectedLetterCode) || 
          (pressedCode === targetKey);
        
        const keyMatch = pressedKey === targetKey || isLetterOrDigit;
        const modMatch = isModAndAlt; 
        const shiftMatch = !!shortcut.shift === e.shiftKey;
 
        if (keyMatch && modMatch && shiftMatch) {
          if (shortcut.scope === activeScope) {
            // Prioridad 1: Coincidencia exacta con el scope activo
            e.preventDefault();
            shortcut.handler();
            return;
          } else if (shortcut.scope === "global" && !fallbackGlobalShortcut) {
            // Prioridad 2: Guardamos el global por si no hay ninguno del scope activo
            fallbackGlobalShortcut = shortcut;
          }
        } else if (e.key === "Escape" && targetKey === "escape") {
          if (shortcut.scope === activeScope) {
            e.preventDefault();
            shortcut.handler();
            return;
          } else if (shortcut.scope === "global" && !fallbackGlobalShortcut) {
            fallbackGlobalShortcut = shortcut;
          }
        }
      }

      // Si no encontramos nada en el scope activo, ejecutamos el global si existe
      if (fallbackGlobalShortcut) {
        e.preventDefault();
        fallbackGlobalShortcut.handler();
        return;
      }
    };
 
    const handleKeyUp = (e: KeyboardEvent) => {
      const isModPressed = e.ctrlKey || e.metaKey;
      const isAltPressed = e.altKey;
      if (!(isModPressed && isAltPressed)) {
        setIsShortcutMode(false);
      }
    };

    const handleBlur = () => {
      setIsShortcutMode(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
 
    // activeScope va en dependencias porque el listener necesita
    // saber el scope actual en cada evaluación
  }, [activeScope, MOD]);
 
  return (
    <KeyboardContext.Provider
      value={{ register, unregister, pushScope, popScope, setScope, activeScope, shortcuts, isShortcutMode, isMac }}
    >
      {children}
      <ShortcutFloatingWidget />
    </KeyboardContext.Provider>
  );
};

export const useKeyboardContext = () => {
  const context = useContext(KeyboardContext);
  if (!context) {
    throw new Error("useKeyboardContext debe usarse dentro de <KeyboardProvider>");
  }
  return context;
};