import { LayoutProps, VisualProps } from "../CommonProps";

/**
 * Tamaños semánticos de modal — mapean a los anchos de MODAL_WIDTHS en variants.ts
 * - "sm"  → max-w-sm  (~384px) — confirmaciones simples
 * - "md"  → max-w-md  (~448px) — formularios pequeños (carrera, semestre)
 * - "lg"  → max-w-lg  (~512px) — formularios medianos (asignatura, usuario)
 * - "xl"  → max-w-xl  (~576px) — formularios estándar
 * - "2xl" → max-w-2xl (~672px) — formularios compuestos (plan de estudio)
 * - "3xl" → max-w-3xl (~768px) — formularios grandes
 * - "4xl" → max-w-4xl (~896px) — formularios muy grandes (registro estudiante)
 * - "full"→ w-full sin límite
 */
export type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";

export interface ModalProps extends LayoutProps, VisualProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  /**
   * Tamaño semántico del modal. Usa `size` para los casos estándar.
   * Si necesitas control pixel-a-pixel usa `maxW` / `smMaxW` / `mdMaxW` directamente.
   */
  size?: ModalSize;
  /**
   * Ancho máximo base. Acepta tokens Tailwind ("md", "lg"…) o número (px arbitrario).
   * Prefiere `size` para casos estándar.
   */
  maxW?: LayoutProps["maxW"];
  /** Ancho máximo desde el breakpoint sm (640px) */
  smMaxW?: LayoutProps["smMaxW"];
  /** Ancho máximo desde el breakpoint md (768px) */
  mdMaxW?: LayoutProps["mdMaxW"];
  /** Ancho máximo desde el breakpoint lg (1024px) */
  lgMaxW?: LayoutProps["lgMaxW"];
}
