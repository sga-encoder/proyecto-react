/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";

 
// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────
 
type Scope = "global" | "table" | "form" | "modal" | "sidebar";
 
interface ShortcutDefinition {
  key: string;         // "e", "1", "enter", "escape"
  alt?: boolean;       // Alt / Option
  mod?: boolean;       // Ctrl (Win) o Cmd (Mac)
  shift?: boolean;
  scope: Scope;        // en qué scope se activa
  description: string; // para el overlay de ayuda (Mod+?)
  handler: () => void;
}
 
 interface KeyboardContextType {
  // Registrar / desregistrar atajos
  register: (id: string, shortcut: ShortcutDefinition) => void;
  unregister: (id: string) => void;
 
  // Cambiar el scope activo usando un stack para soportar modales y superposiciones
  pushScope: (scope: Scope) => void;
  popScope: (scope: Scope) => void;
  setScope: (scope: Scope) => void; // mantenemos por compatibilidad manual
  activeScope: Scope;
 
  // Para el overlay de ayuda
  shortcuts: Map<string, ShortcutDefinition>;

  // Flag true cuando la tecla modificadora principal se mantiene oprimida
  isShortcutMode: boolean;
  // Sistema Mac o PC
  isMac: boolean;
}

const KeyboardContext = createContext<KeyboardContextType | undefined>(undefined);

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