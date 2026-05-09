/**
 * layout-variants.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Tipos de variantes para los componentes de layout (Flex, Box).
 * Separados de variants.ts para evitar dependencias circulares entre
 * la capa de modelos y la capa de componentes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/** Presets declarativos para el componente Flex */
export type FlexVariant =
  | "row-xs"
  | "row-sm"
  | "row-md"
  | "spread"
  | "centered"
  | "responsive-split"
  | "form-center";

/** Presets declarativos para el componente Box */
export type BoxVariant =
  | "section"
  | "overlay-anchor"
  | "cardBody"
  | "modal-lg";
