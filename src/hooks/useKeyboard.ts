import { useEffect, useCallback, useRef } from "react";
import { useKeyboardContext } from "../context/KeyboardContext";

// ─────────────────────────────────────────────
// Tipos
// ─────────────────────────────────────────────

type Scope = "global" | "table" | "form" | "modal" | "sidebar";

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
  const { register, unregister, pushScope, popScope } = useKeyboardContext();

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

  const shortcutsRef = useRef(shortcuts);
  useEffect(() => {
    shortcutsRef.current = shortcuts;
  }, [shortcuts]);

  // Usamos una ref para guardar los IDs registrados y evitar unregister/register constantes
  const registeredIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    // const currentShortcutIds = Object.keys(shortcuts);
    const registeredIds = registeredIdsRef.current;

    // 1. Eliminar los que ya no están en el objeto actual
    registeredIds.forEach((id) => {
      if (!shortcuts[id]) {
        unregister(id);
        registeredIds.delete(id);
      }
    });

    // 2. Registrar o actualizar los actuales
    Object.entries(shortcuts).forEach(([id, config]) => {
      register(id, {
        ...config,
        handler: () => {
          // Siempre usamos la versión más reciente de la ref
          shortcutsRef.current[id]?.handler();
        }
      });
      registeredIds.add(id);
    });

    // Nota: El cleanup solo debería actuar al desmontar el componente realmente
    // o si queremos una limpieza total, pero aquí confiamos en el diffing anterior
  }, [shortcuts, register, unregister]);

  // Cleanup al desmontar
  useEffect(() => {
    return () => {
      registeredIdsRef.current.forEach((id) => {
        unregister(id);
      });
      registeredIdsRef.current.clear();
    };
  }, [unregister]);

  return { activateThisScope, deactivateThisScope };
};