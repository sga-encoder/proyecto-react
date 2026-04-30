import { useEffect, useCallback, useRef } from "react";
import { useKeyboardContext } from "../context/KeyboardContext";

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────

type Scope = "global" | "table" | "form" | "modal";

interface ShortcutConfig {
  key: string;
  alt?: boolean;
  mod?: boolean;
  shift?: boolean;
  scope: Scope;
  description: string;
  handler: () => void;
}

interface UseKeyboardOptions {
  // Si se pasa un scope, este hook lo activa al montar y lo desactiva al desmontar
  // Útil para tablas y formularios que quieren "tomar el control" del teclado
  activateScope?: Scope;
  shortcuts: Record<string, ShortcutConfig>;
}

// ─────────────────────────────────────────────
// Hook personalizado
// ─────────────────────────────────────────────

/**
 * useKeyboard — registra atajos de teclado para un componente.
 *
 * Se limpia automáticamente cuando el componente se desmonta.
 *
 * Ejemplo de uso en ManagementUser.tsx:
 *
 *   useKeyboard({
 *     shortcuts: {
 *       "user-create": {
 *         key: "n", alt: true, scope: "global",
 *         description: "Crear nuevo usuario",
 *         handler: handleCreate,           // ← envuelto en useCallback
 *       },
 *       "user-refresh": {
 *         key: "r", alt: true, scope: "global",
 *         description: "Refrescar lista",
 *         handler: fetchData,
 *       },
 *     },
 *   });
 *
 * Ejemplo de uso en TableComponent.tsx (con scope):
 *
 *   useKeyboard({
 *     activateScope: "table",              // activa el scope "table" al montar
 *     shortcuts: {
 *       "table-row-1": {
 *         key: "1", alt: true, scope: "table",
 *         description: "Seleccionar fila 1",
 *         handler: () => setSelectedRow(0),
 *       },
 *       "table-edit": {
 *         key: "e", alt: true, scope: "table",
 *         description: "Editar fila seleccionada",
 *         handler: handleEdit,
 *       },
 *       "table-exit": {
 *         key: "Escape", scope: "table",
 *         description: "Salir del modo tabla",
 *         handler: exitTableScope,
 *       },
 *     },
 *   });
 */
export const useKeyboard = ({ shortcuts, activateScope }: UseKeyboardOptions) => {
  const { register, unregister, pushScope, popScope, setScope } = useKeyboardContext();

  const activateThisScope = useCallback(() => {
    if (activateScope) pushScope(activateScope);
  }, [activateScope, pushScope]);

  const deactivateThisScope = useCallback(() => {
    if (activateScope) popScope(activateScope);
  }, [activateScope, popScope]);

  // Activate automatically on mount if activateScope is provided
  useEffect(() => {
    if (activateScope) {
      pushScope(activateScope);
      return () => popScope(activateScope);
    }
  }, [activateScope, pushScope, popScope]);

  // Actualizamos permanentemente una ref con la versión más reciente de shortcuts
  // para evitar re-renders por objetos inline
  const shortcutsRef = useRef(shortcuts);
  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  useEffect(() => {
    // Registrar todos repensando el lifecycle. Si los shortcuts en el config cambian (por ej: data se carga), debemos re-registrar
    const currentShortcuts = shortcuts;
    Object.entries(currentShortcuts).forEach(([id, config]) => {
      // Modificamos el handler para que siempre use la versión más nueva desde la ref
      register(id, {
        ...config,
        handler: () => {
          shortcutsRef.current[id]?.handler();
        }
      });
    });

    // Limpiar cuando cambian los atajos (o se desmonta)
    return () => {
      Object.keys(currentShortcuts).forEach((id) => {
        unregister(id);
      });
    };
  }, [shortcuts, register, unregister]);

  return { activateThisScope, deactivateThisScope };
};