/**
 * variants.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Variantes semánticas extraídas de los patrones reales del proyecto.
 * Cada objeto mapea un nombre de variante a clases Tailwind concretas.
 *
 * USO:
 *   import { SURFACE_VARIANTS, COLOR_TOKEN, STATUS_ICON_VARIANTS } from "./variants";
 *
 *   // En un componente:
 *   <div className={SURFACE_VARIANTS.card}>...</div>
 *   <div className={`${COLOR_TOKEN.brand.bg} ${COLOR_TOKEN.brand.text}`}>...</div>
 *
 * REGLA: Ningún componente fuera de components/ui/ debe escribir clases Tailwind
 * directamente. Si un patrón nuevo aparece más de una vez → agrégalo aquí.
 * ─────────────────────────────────────────────────────────────────────────────
 * REGLA DE VARIANTES:
 * - ≥ 3 usos idénticos o casi idénticos → agregar variante aquí
 * - Exactamente 2 usos → esperar
 * - 1 uso o contexto muy específico → props sueltas en el componente
 *
 * Las props explícitas SIEMPRE ganan sobre la variante.
 * Si una variante necesita una excepción, pasar la prop suelta encima:
 *   <Flex variant="row-sm" gap={5}>  ← gap=5 sobrescribe el gap=3 de row-sm
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Re-export layout variant types (defined in models to avoid circular deps)
export type { FlexVariant, BoxVariant } from "../../../models/Components/ui/layout/layout-variants";

// ─────────────────────────────────────────────────────────────────────────────
// 1. SURFACE — Contenedores con fondo, borde y sombra
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - Surface.tsx (variant="card")           → CrudPageLayout, StudyPlan, TableComponent
 *   - ComponentCard.tsx (variant="card")     → todas las páginas Example
 *   - ChartTab.tsx (variant="surface")       → gráficas del dashboard
 *   - ActionModal.tsx (Surface data block)   → bloque de datos en modales
 *   - FilterSection.tsx (Surface container)  → barra de filtros
 */
export const SURFACE_VARIANTS = {
  /** Tarjeta principal de página: borde, fondo blanco, sombra. Uso: CrudPageLayout, StudyPlan */
  card: "rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] shadow-theme-xs",

  /** Contenedor interior con fondo gris suave. Uso: ChartTab tabs wrapper */
  surface: "bg-gray-100 dark:bg-gray-900 rounded-lg",

  /** Bloque de datos en modal (data preview block). Uso: ActionModal */
  dataBlock: "rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.05] p-4",

  /** Panel colapsable de filtros. Uso: FilterSection */
  filterPanel: "border-b border-gray-200 dark:border-gray-800 bg-transparent p-5 sm:p-6",

  /** Fila de header de tarjeta con separador inferior. Uso: ComponentCard header */
  cardHeader: "px-6 py-5 border-b border-gray-200 dark:border-gray-800",

  /** Cuerpo de tarjeta con padding estándar. Uso: ComponentCard body, CrudPageLayout body */
  cardBody: "p-4 sm:p-6",

  /** Sección de resumen con bordes arriba/abajo. Uso: StudyPlanSummary */
  summaryBar: "px-4 py-6 sm:px-6 border-t border-b border-gray-200 dark:border-gray-800",

  /** Panel lateral / inset dentro de otro Surface. Uso: Modal de confirmación */
  inset: "rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.03]",

  /** Overlay semitransparente para fondos de modal */
  overlay: "bg-black/50 dark:bg-black/70 backdrop-blur-sm",
} as const;

export type SurfaceVariantKey = keyof typeof SURFACE_VARIANTS;

// ─────────────────────────────────────────────────────────────────────────────
// 2. COLOR TOKEN — Sistema de color semántico del proyecto
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - IconBox.tsx   → variantes brand / gray / error / success / warning
 *   - StatBox.tsx   → variantes blue / emerald / brand / warning
 *   - Badge.tsx     → variantes light/solid × primary/success/error/warning
 *   - StatusIcon.tsx → error-50 (activo) / warning-50 (inactivo)
 *   - AvatarWithStatus.tsx → success-500 / error-500 / gray-400
 *
 * Estructura de cada token: { bg, darkBg, text, darkText, border, darkBorder }
 * → Listo para destructurar en cualquier componente sin tocar Tailwind.
 */
export const COLOR_TOKEN = {
  brand: {
    bg: "bg-brand-50",
    darkBg: "dark:bg-brand-500/10",
    text: "text-brand-600",
    darkText: "dark:text-brand-400",
    valuText: "text-brand-700",
    darkValTxt: "dark:text-brand-300",
    border: "border-brand-100",
    darkBorder: "dark:border-brand-500/20",
  },
  error: {
    bg: "bg-error-50",
    darkBg: "dark:bg-error-500/10",
    text: "text-error-600",
    darkText: "dark:text-error-400",
    valuText: "text-error-700",
    darkValTxt: "dark:text-error-300",
    border: "border-error-100",
    darkBorder: "dark:border-error-500/20",
  },
  success: {
    bg: "bg-success-50",
    darkBg: "dark:bg-success-500/10",
    text: "text-success-600",
    darkText: "dark:text-success-400",
    valuText: "text-success-700",
    darkValTxt: "dark:text-success-300",
    border: "border-success-100",
    darkBorder: "dark:border-success-500/20",
  },
  warning: {
    bg: "bg-warning-50",
    darkBg: "dark:bg-warning-500/10",
    text: "text-warning-600",
    darkText: "dark:text-warning-400",
    valuText: "text-warning-700",
    darkValTxt: "dark:text-warning-300",
    border: "border-warning-100",
    darkBorder: "dark:border-warning-500/20",
  },
  gray: {
    bg: "bg-gray-50",
    darkBg: "dark:bg-gray-800",
    text: "text-gray-600",
    darkText: "dark:text-gray-400",
    valuText: "text-gray-700",
    darkValTxt: "dark:text-gray-300",
    border: "border-gray-200",
    darkBorder: "dark:border-gray-700",
  },
  /** blue/emerald son alias usados por StatBox (fuera del token system de brand) */
  blue: {
    bg: "bg-blue-50",
    darkBg: "dark:bg-blue-500/10",
    text: "text-blue-600",
    darkText: "dark:text-blue-400",
    valuText: "text-blue-700",
    darkValTxt: "dark:text-blue-300",
    border: "border-blue-100",
    darkBorder: "dark:border-blue-500/20",
  },
  emerald: {
    bg: "bg-emerald-50",
    darkBg: "dark:bg-emerald-500/10",
    text: "text-emerald-600",
    darkText: "dark:text-emerald-400",
    valuText: "text-emerald-700",
    darkValTxt: "dark:text-emerald-300",
    border: "border-emerald-100",
    darkBorder: "dark:border-emerald-500/20",
  },
} as const;

export type ColorTokenKey = keyof typeof COLOR_TOKEN;

/** Helper: obtiene las 6 clases concatenadas de un token de color */
export const getColorToken = (
  key: ColorTokenKey,
  parts: (keyof typeof COLOR_TOKEN[ColorTokenKey])[] = ["bg", "darkBg", "text", "darkText", "border", "darkBorder"]
): string =>
  parts.map((p) => COLOR_TOKEN[key][p]).join(" ");

// ─────────────────────────────────────────────────────────────────────────────
// 3. STATUS_ICON — Icono de estado activo/inactivo
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - StatusIcon.tsx → usado en TODAS las páginas Academic (Careers, Subjects, Semesters)
 *     y en Management/User. Siempre: activo → error (rojo), inactivo → warning (amarillo).
 *
 * Convención del dominio:
 *   active = true  → la acción es "Desactivar" → color error (peligro)
 *   active = false → la acción es "Activar"    → color warning (precaución)
 */
export const STATUS_ICON_VARIANTS = {
  active: {
    container: `${COLOR_TOKEN.error.bg} ${COLOR_TOKEN.error.darkBg} ${COLOR_TOKEN.error.text} ${COLOR_TOKEN.error.darkText}`,
    label: "Activo",
    actionLabel: "Desactivar",
    badgeColor: "success" as const,
  },
  inactive: {
    container: `${COLOR_TOKEN.warning.bg} ${COLOR_TOKEN.warning.darkBg} ${COLOR_TOKEN.warning.text} ${COLOR_TOKEN.warning.darkText}`,
    label: "Inactivo",
    actionLabel: "Activar",
    badgeColor: "warning" as const,
  },
} as const;

/** Devuelve la variante correcta basándose en el campo is_active */
export const getStatusVariant = (isActive?: boolean) =>
  isActive ? STATUS_ICON_VARIANTS.active : STATUS_ICON_VARIANTS.inactive;

// ─────────────────────────────────────────────────────────────────────────────
// 4. ICON_BOX_VARIANTS — Caja cuadrada para iconos (con borde y sombra)
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - IconBox.tsx → usado en AvailableSubjects, CurrentPlanContent (section headers)
 * Estructura: contenedor flex 40×40 redondeado con borde y sombra.
 */
export const ICON_BOX_BASE = "flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm";

export const ICON_BOX_VARIANTS: Record<ColorTokenKey, string> = {
  brand: `${ICON_BOX_BASE} ${getColorToken("brand")}`,
  error: `${ICON_BOX_BASE} ${getColorToken("error")}`,
  success: `${ICON_BOX_BASE} ${getColorToken("success")}`,
  warning: `${ICON_BOX_BASE} ${getColorToken("warning")}`,
  gray: `${ICON_BOX_BASE} ${getColorToken("gray")}`,
  blue: `${ICON_BOX_BASE} ${getColorToken("blue")}`,
  emerald: `${ICON_BOX_BASE} ${getColorToken("emerald")}`,
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. STAT_BOX_VARIANTS — Caja de métrica con número y etiqueta
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - StatBox.tsx → StudyPlanSummary: Asignaturas (blue), Total Créditos (emerald)
 * Estructura: flex con gap, padding, rounded-xl, borde y sombra-xs.
 */
export const STAT_BOX_VARIANTS: Record<ColorTokenKey, { container: string; label: string; value: string }> = {
  brand: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("brand", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.brand.text} ${COLOR_TOKEN.brand.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.brand.valuText} ${COLOR_TOKEN.brand.darkValTxt}`,
  },
  error: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("error", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.error.text} ${COLOR_TOKEN.error.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.error.valuText} ${COLOR_TOKEN.error.darkValTxt}`,
  },
  success: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("success", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.success.text} ${COLOR_TOKEN.success.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.success.valuText} ${COLOR_TOKEN.success.darkValTxt}`,
  },
  warning: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("warning", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.warning.text} ${COLOR_TOKEN.warning.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.warning.valuText} ${COLOR_TOKEN.warning.darkValTxt}`,
  },
  gray: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("gray", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.gray.text} ${COLOR_TOKEN.gray.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.gray.valuText} ${COLOR_TOKEN.gray.darkValTxt}`,
  },
  blue: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("blue", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.blue.text} ${COLOR_TOKEN.blue.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.blue.valuText} ${COLOR_TOKEN.blue.darkValTxt}`,
  },
  emerald: {
    container: `px-5 py-2.5 rounded-xl border shadow-xs ${getColorToken("emerald", ["bg", "darkBg", "border", "darkBorder"])}`,
    label: `text-xs font-bold uppercase tracking-wide ${COLOR_TOKEN.emerald.text} ${COLOR_TOKEN.emerald.darkText}`,
    value: `text-2xl font-black leading-none ${COLOR_TOKEN.emerald.valuText} ${COLOR_TOKEN.emerald.darkValTxt}`,
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. INFO_LIST — Lista de pares Etiqueta / Valor
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - InfoList.tsx → renderItemInfo en Careers, Subjects, Semesters, User
 * Estructura: filas flex separadas por borde inferior que desaparece en last:.
 */
export const INFO_LIST_VARIANTS = {
  /** Wrapper de la lista */
  list: "space-y-3",

  /** Fila individual de item */
  row: "flex justify-between items-center text-sm border-b border-gray-100 dark:border-white/[0.05] pb-2 last:border-0 last:pb-0",

  /** Celda de etiqueta (izquierda) */
  label: "text-gray-500 dark:text-gray-400 font-medium",

  /** Celda de valor (derecha) */
  value: "text-gray-800 dark:text-white/90 font-semibold",

  /** Modificador capitalize para el valor */
  valueCapitalize: "text-gray-800 dark:text-white/90 font-semibold capitalize",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 7. DROPDOWN_ITEM — Items de menú contextual y notificaciones
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - DropdownItem.tsx  → UserDropdown, NotificationDropdown, ActionButton sub-actions
 *   - NotificationItem.tsx → className "flex gap-3 rounded-lg border-b ... hover:bg-gray-100"
 */
export const DROPDOWN_ITEM_VARIANTS = {
  /** Item de menú genérico (baseClassName por defecto de DropdownItem) */
  base: "block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/[0.03] dark:hover:text-white",

  /** Item de notificación con avatar (NotificationItem) */
  notification: "flex gap-3 rounded-lg border-b border-gray-100 dark:border-gray-800 px-4.5 py-3 hover:bg-gray-100 dark:hover:bg-white/5",

  /** Modificador disabled — se agrega encima del base */
  disabled: "opacity-50 cursor-not-allowed pointer-events-none",

  /** Nav item en sidebar/dropdown con icono */
  nav: "flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/[0.03] dark:hover:text-white rounded-lg",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 8. AVATAR_STATUS — Indicador de presencia sobre avatar
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - AvatarWithStatus.tsx → NotificationItem, UserDropdown
 */
export const AVATAR_STATUS_VARIANTS = {
  /** Wrapper relativo para posicionar el indicador */
  wrapper: "relative block w-10 h-10 max-w-10 rounded-full z-1",

  /** Punto de estado (posición absoluta sobre el avatar) */
  dot: "absolute bottom-0 right-0 z-10 h-2.5 w-2.5 rounded-full border-[1.5px] border-white dark:border-gray-900",

  /** Colores por estado */
  online: "bg-success-500",
  offline: "bg-gray-400",
  busy: "bg-error-500",
  none: "hidden",
} as const;

export type AvatarStatus = "online" | "offline" | "busy" | "none";

// ─────────────────────────────────────────────────────────────────────────────
// 9. SUMMARY_LABEL — Patrón de etiqueta/valor centrado (StudyPlanSummary)
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - StudyPlanSummary.tsx → "CARRERA", "VERSIÓN", "ÚLTIMA ACTUALIZACIÓN"
 * Siempre: Stack(align=center) > Text(uppercase, wider) + Text(bold)
 */
export const SUMMARY_LABEL_VARIANTS = {
  /** Etiqueta: pequeña, uppercase, letra separada */
  label: "text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400",

  /** Valor: normal size, bold */
  value: "text-sm font-bold text-gray-900 dark:text-white",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 10. SHORTCUT_HINT — Badge de atajo de teclado
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - ShortcutHint.tsx → usado en FilterSection, ActionButton, ActionModal footer
 * Dos variantes: absolute (sobre botones de tabla) e inline (dentro de botones).
 */
export const SHORTCUT_HINT_VARIANTS = {
  /** Contenedor base del badge */
  base: "flex items-center justify-center rounded-sm bg-gray-800 dark:bg-gray-700 px-1.5 py-0.5 font-bold text-white shadow-sm ring-1 ring-transparent transition-opacity min-w-[20px]",

  /** Posicionado sobre el elemento padre (tabla/botones de fila) */
  absolute: "absolute block",

  /** Incrustado inline dentro de un botón */
  inline: "inline-flex ml-1.5",

  /** Cuando el scope está activo */
  active: "opacity-100",

  /** Cuando el scope está inactivo */
  inactive: "opacity-40",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 11. FORM_SECTION — Sección de formulario con título/descripción
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - FormSection.tsx → MultiStepForm, CreateUpdateCareerForm, todos los forms
 *   - ComponentCard.tsx header → mismo patrón título + descripción
 */
export const FORM_SECTION_VARIANTS = {
  /** Título de sección (h6 level) */
  title: "text-sm font-semibold text-gray-900 dark:text-white",

  /** Descripción de sección */
  desc: "text-sm text-gray-500 dark:text-gray-400",

  /** Grid de 2 columnas en desktop, 1 en mobile (FormGrid) */
  grid: "grid grid-cols-1 gap-4 sm:grid-cols-2",

  /** Campo que ocupa todo el ancho (textarea, dropzone, switch) */
  gridFull: "sm:col-span-2",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 12. TABLE_ROW — Filas de tabla con selección y hover
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - TableComponent.tsx → manejo de selectedRowIndex con ring y fondo
 */
export const TABLE_ROW_VARIANTS = {
  /** Fila normal */
  base: "border-b border-gray-100 dark:border-white/[0.05] hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors",

  /** Fila seleccionada (keyboard navigation) */
  selected: "border-b border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-500/10 ring-1 ring-brand-300 dark:ring-brand-700",

  /** Celda base */
  cell: "px-4 py-3 text-sm text-gray-700 dark:text-gray-300",

  /** Celda de acciones (alineada a la derecha) */
  actionsCell: "px-4 py-3 text-right",

  /** Header de tabla */
  header: "px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-left border-b border-gray-200 dark:border-gray-800",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 13. COLLAPSIBLE_FILTER — Área colapsable de filtros
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - FilterSection.tsx → CollapsibleContent con bordes y responsividad
 */
export const FILTER_COLLAPSIBLE_VARIANTS = {
  /** Área colapsable en mobile (hidden en lg) */
  area: "mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 lg:border-t-0 lg:mt-0 lg:pt-0 lg:block",

  /** Contenedor interno de los campos select */
  fields: "flex flex-col lg:flex-row lg:items-end gap-4",

  /** Campo individual de filtro */
  field: "flex-1 min-w-[200px]",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 14. MODAL_FOOTER — Botones de acción al pie del modal
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - ActionModal.tsx → Cancelar + Confirmar siempre en flex centrado
 *   - CreateUpdateModal.tsx → Cancelar + Submit
 *   - FormComponent.tsx → nav. entre pasos y submit
 */
export const MODAL_FOOTER_VARIANTS = {
  /** Contenedor de botones de modal */
  container: "flex items-center justify-center w-full gap-3 mt-2",

  /** Botón de acción a ancho completo dentro del footer */
  button: "flex items-center justify-center gap-2 w-full",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 15. BREADCRUMB — Cabecera de página con título y navegación
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - PageBreadcrumb.tsx → todas las páginas de gestión
 */
export const BREADCRUMB_VARIANTS = {
  /** Wrapper flex que separa título y nav */
  wrapper: "flex flex-wrap items-center justify-between gap-3 mb-6",

  /** Lista de ítems ol */
  list: "flex items-center gap-1.5",

  /** Separador SVG → se renderiza inline */
  separatorSize: { width: 17, height: 16 },

  /** Ítem actual (último) */
  current: "text-sm font-medium text-white/90 dark:text-white/90",

  /** Link a páginas anteriores */
  link: "flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 16. PAGE_LAYOUT — Variantes de layout de página completa
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Patrón detectado en:
 *   - StudyPlan.tsx → dos paneles horizontales en lg
 *   - CrudPageLayout.tsx → Box > Surface(card) > FilterSection + TableBody
 */
export const PAGE_LAYOUT_VARIANTS = {
  /** Contenedor raíz de página */
  root: "flex flex-col gap-6",

  /** Dos paneles lado a lado en lg (StudyPlan) */
  twoPanels: "flex flex-col gap-8 lg:flex-row lg:items-start",

  /** Panel principal (derecha en StudyPlan — plan actual) */
  mainPanel: "flex-1 min-w-0",

  /** Panel secundario (izquierda en StudyPlan — asignaturas disponibles) */
  sidePanel: "w-full lg:w-80 shrink-0",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 17. ALERT — Avisos de severidad
// ─────────────────────────────────────────────────────────────────────────────
export const ALERT_VARIANTS = {
  success: {
    container: "rounded-xl border border-success-500 bg-success-50 dark:border-success-500/30 dark:bg-success-500/15 p-4",
    icon: "text-success-500",
  },
  error: {
    container: "rounded-xl border border-error-500 bg-error-50 dark:border-error-500/30 dark:bg-error-500/15 p-4",
    icon: "text-error-500",
  },
  warning: {
    container: "rounded-xl border border-warning-500 bg-warning-50 dark:border-warning-500/30 dark:bg-warning-500/15 p-4",
    icon: "text-warning-500",
  },
  info: {
    container: "rounded-xl border border-blue-light-500 bg-blue-light-50 dark:border-blue-light-500/30 dark:bg-blue-light-500/15 p-4",
    icon: "text-blue-light-500",
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 18. BADGE — Etiquetas de estado
// ─────────────────────────────────────────────────────────────────────────────
export const BADGE_VARIANTS = {
  base: "inline-flex items-center justify-center gap-1 rounded-full font-medium transition-colors",
  size: {
    sm: "px-2 py-0.5 text-theme-xs",
    md: "px-2.5 py-0.5 text-sm",
  },
  light: {
    primary: "bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400",
    success: "bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500",
    error: "bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500",
    warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400",
    info: "bg-blue-light-50 text-blue-light-500 dark:bg-blue-light-500/15 dark:text-blue-light-500",
    brand: "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400",
    gray: "bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/80",
    light: "bg-gray-100 text-gray-700 dark:bg-white/5 dark:text-white/80",
    dark: "bg-gray-500 text-white dark:bg-white/5 dark:text-white",
  },
  solid: {
    primary: "bg-brand-500 text-white dark:text-white",
    success: "bg-success-500 text-white dark:text-white",
    error: "bg-error-500 text-white dark:text-white",
    warning: "bg-warning-500 text-white dark:text-white",
    info: "bg-blue-light-500 text-white dark:text-white",
    light: "bg-gray-400 dark:bg-white/5 text-white dark:text-white/80",
    dark: "bg-gray-700 text-white dark:text-white",
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 19. BUTTON — Estilos para botones e IconButtons
// ─────────────────────────────────────────────────────────────────────────────
export const BUTTON_VARIANTS = {
  base: "inline-flex items-center justify-center gap-2 transition font-medium disabled:cursor-not-allowed disabled:opacity-70",

  /** Variantes semánticas de botones */
  variants: {
    primary: "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300",
    outline: "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
    danger: "bg-error-500 text-white shadow-theme-xs hover:bg-error-600 disabled:bg-error-300",
    warning: "bg-warning-500 text-white shadow-theme-xs hover:bg-warning-600 disabled:bg-warning-300",
    ghost: "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg",
    bordered: "text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-800 rounded-lg",
    link: "text-brand-600 hover:underline p-0 h-auto font-semibold dark:text-brand-400",
  },

  /** Tamaños para botones con texto */
  sizes: {
    sm: "px-4 py-3 text-sm rounded-lg",
    md: "px-5 py-3.5 text-sm rounded-lg",
  },

  /** Tamaños para IconButtons (cuadrados) */
  iconSizes: {
    sm: "w-8 h-8 rounded-lg",
    md: "w-10 h-10 rounded-lg",
    lg: "w-11 h-11 rounded-lg",
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 20. BELL & MENU TRIGGER — Triggers de cabecera
// ─────────────────────────────────────────────────────────────────────────────
export const BELL_VARIANTS = {
  button: "dropdown-toggle relative flex items-center justify-center h-11 w-11 rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white",
  badge: "absolute right-0 top-0.5 z-10 h-2 w-2 rounded-full flex",
  ping: "absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping",
} as const;

export const MENU_TRIGGER_VARIANTS = {
  button: "dropdown-toggle flex items-center gap-3 text-gray-700 dark:text-gray-400",
  avatarWrapper: "overflow-hidden rounded-full h-11 w-11 flex-shrink-0",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 21. OAUTH — Botones de login social
// ─────────────────────────────────────────────────────────────────────────────
export const OAUTH_BUTTON_VARIANTS = {
  base: "inline-flex items-center justify-center gap-3 py-3 text-sm font-normal text-gray-700 transition-colors bg-gray-100 rounded-lg px-7 hover:bg-gray-200 hover:text-gray-800 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 22. SIDEBAR — Layout del menú lateral
// ─────────────────────────────────────────────────────────────────────────────
export const SIDEBAR_VARIANTS = {
  root: "fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200",
  logoArea: "py-8 flex items-center justify-between",
  nav: "flex flex-col gap-1.5 overflow-y-auto no-scrollbar",
} as const;

export const SIDEBAR_NAV_VARIANTS = {
  item: "group relative flex items-center gap-2.5 rounded-sm px-4 py-2 font-medium text-gray-500 duration-300 ease-in-out hover:bg-gray-100 dark:hover:bg-white/5 dark:text-gray-400 dark:hover:text-white",
  itemActive: "bg-gray-100 text-gray-900 dark:bg-white/5 dark:text-white",
  subItem: "group relative flex items-center gap-2.5 rounded-md px-4 py-2 font-medium text-gray-500 duration-300 ease-in-out hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 23. STEP_TABS — Navegación de formularios multi-paso
// ─────────────────────────────────────────────────────────────────────────────
export const STEP_TABS_VARIANTS = {
  container: "flex items-center gap-4 overflow-x-auto no-scrollbar pb-4 border-b border-gray-100 dark:border-gray-800",
  tab: "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
  active: "bg-brand-500 text-white shadow-sm",
  inactive: "bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10",
  completed: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 24. FLEX_VARIANTS — Combinaciones de Flex de uso frecuente
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Variantes declarativas para el componente Flex.
 * Las props explícitas del componente SIEMPRE ganan sobre la variante.
 *
 * USO:
 *   <Flex variant="spread">...</Flex>
 *   <Flex variant="responsive-split" p={4}>...</Flex>
 */
export const FLEX_VARIANTS = {
  /** Fila con items centrados, gap pequeño */
  "row-xs": { align: "center", gap: 2 },
  /** Fila con items centrados, gap mediano */
  "row-sm": { align: "center", gap: 3 },
  /** Fila con items centrados, gap normal */
  "row-md": { align: "center", gap: 4 },
  /** Fila que separa contenido a los extremos */
  "spread": { align: "center", justify: "between" },
  /** Flex totalmente centrado (horizontal y vertical) */
  "centered": { align: "center", justify: "center" },
  /** Columna en mobile → fila en lg, util para headers de sección */
  "responsive-split": { direction: "col", gap: 6, lgDirection: "row", lgAlign: "start", lgJustify: "between" },
  /** Columna centrada con ancho máximo, para layouts de formulario */
  "form-center": { direction: "col", justify: "center", flex: 1, w: "full", maxW: "md", mx: "auto" },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 25. BOX_VARIANTS — Combinaciones de Box de uso frecuente
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Variantes declarativas para el componente Box.
 *
 * USO:
 *   <Box variant="section">...</Box>
 */
export const BOX_VARIANTS = {
  /** Sección con padding responsivo estándar */
  "section": { p: 4, smP: 6 },
  /** Ancla de posicionamiento para overlays */
  "overlay-anchor": { position: "relative", display: "flex", align: "center", justify: "center" },
  /** Padding de contenido de modal simple */
  "cardBody": { p: 4, smP: 6 },
  /** Padding de modal grande (ActionModal, CreateUpdateStudyPlanModal) */
  "modal-lg": { p: 6, smP: 8 },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// 26. MODAL_SIZES — Tamaños semánticos de modales (breakpoints estándar Tailwind)
// ─────────────────────────────────────────────────────────────────────────────
/**
 * Usa el prop `size` en <Modal> para los casos estándar.
 * Internamente mapea al token Tailwind max-w-{size}.
 *
 * Referencia de anchos:
 *   sm   →  384px   confirmaciones simples, alertas
 *   md   →  448px   formularios de 1 campo (carrera, semestre)
 *   lg   →  512px   formularios pequeños (asignatura)
 *   xl   →  576px   formularios estándar (usuario)
 *   2xl  →  672px   formularios con secciones (plan de estudio simple)
 *   3xl  →  768px   formularios compuestos (plan de estudio completo)
 *   4xl  →  896px   formularios grandes (registro estudiante)
 *
 * Uso:
 *   <Modal size="md">       ← usa el token Tailwind
 *   <CreateUpdateModal size="lg" ...>
 *
 * Para casos excepcionales con px arbitrarios, usa maxW + mdMaxW directamente:
 *   <Modal maxW={450} mdMaxW={700}>
 *
 * DEPRECATED: MODAL_WIDTHS — usa `size` en su lugar.
 */
export const MODAL_WIDTHS = {
  /** @deprecated Usa <Modal size="md"> */
  small: { size: "md" as const },
  /** @deprecated Usa <Modal size="2xl"> */
  medium: { size: "2xl" as const },
  /** @deprecated Usa <Modal size="4xl"> */
  large: { size: "4xl" as const },
} as const;

export type ModalWidthKey = keyof typeof MODAL_WIDTHS;

// FlexVariant and BoxVariant types are re-exported at the top of this file
// from models/Components/ui/layout/layout-variants.ts
