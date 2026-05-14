import type {
  LayoutProps,
  VisualProps,
  TypographyProps,
  InteractiveProps,
  FlexComponentProps,
  GridComponentProps,
  RotateValue,
  ScaleValue,
  TranslateValue,
} from "../../../models/Components/ui/CommonProps";

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Helper to check if a value is an arbitrary CSS value or has units */
const isArbitrary = (v: string | number): boolean => {
  if (typeof v === "number") {
    // Tailwind spacing scale: 0, 0.5, 1, 1.5, 2, ..., 12, 14, 16, ..., 96
    const standardScale = [
      0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96
    ];
    return !standardScale.includes(v);
  }
  if (v.startsWith("[") && v.endsWith("]")) return true;
  return /^[0-9.-]+(px|vw|vh|rem|em|%|svh|dvh)$/.test(v);
};

/** Formats a value for Tailwind (e.g. 4 -> 4, 260 -> [260px], "10vw" -> [10vw]) */
const fv = (v: string | number | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (typeof v === "number") {
    return isArbitrary(v) ? `[${v}px]` : String(v);
  }
  if (isArbitrary(v)) {
    return v.startsWith("[") ? v : `[${v}]`;
  }
  return v;
};

/** Converts a SizeValue to a Tailwind size string (legacy alias for fv) */
const sv = fv;

/** Converts a SpacingScale to a Tailwind spacing string (legacy alias for fv) */
const sp = fv;
 
/** Formats a font size (handles standard Tailwind, custom theme- prefix, and arbitrary values) */
const fs = (v: string | number | undefined): string | undefined => {
  if (v === undefined) return undefined;
  const standard = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"];
  if (typeof v === "string" && standard.includes(v)) {
    return `theme-${v}`;
  }
  return fv(v);
};

/** Push a class to array if the value is defined (no-op otherwise) */
const push = (classes: string[], cls: string | undefined) => {
  if (cls) classes.push(cls);
};

const BREAKPOINTS = ["", "sm", "md", "lg", "xl", "xxl"] as const;
type BP = typeof BREAKPOINTS[number];

// ─────────────────────────────────────────────────────────────────────────────
// getLayoutClasses
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Converts LayoutProps to an array of Tailwind class strings.
 * Every property here maps 1-to-1 to a Tailwind utility — no magic strings.
 */
export const getLayoutClasses = (props: LayoutProps): string[] => {
  const c: string[] = [];

  // ── Margin (base + responsive) ──────────────────────────────────
  BREAKPOINTS.forEach((b: BP) => {
    const pfx = b ? `${b === "xxl" ? "2xl" : b}:` : "";
    const m  = b ? props[`${b}M`]  : props.m;
    const mt = b ? props[`${b}Mt`] : props.mt;
    const mb = b ? props[`${b}Mb`] : props.mb;
    const ml = b ? props[`${b}Ml`] : props.ml;
    const mr = b ? props[`${b}Mr`] : props.mr;
    const mx = b ? props[`${b}Mx`] : props.mx;
    const my = b ? props[`${b}My`] : props.my;
    if (m  !== undefined) c.push(`${pfx}m-${sp(m)}`);
    if (mt !== undefined) c.push(`${pfx}mt-${sp(mt)}`);
    if (mb !== undefined) c.push(`${pfx}mb-${sp(mb)}`);
    if (ml !== undefined) c.push(`${pfx}ml-${sp(ml)}`);
    if (mr !== undefined) c.push(`${pfx}mr-${sp(mr)}`);
    if (mx !== undefined) c.push(`${pfx}mx-${sp(mx)}`);
    if (my !== undefined) c.push(`${pfx}my-${sp(my)}`);
  });

  // ── Padding (base + responsive) ─────────────────────────────────
  BREAKPOINTS.forEach((b: BP) => {
    const pfx = b ? `${b === "xxl" ? "2xl" : b}:` : "";
    const p  = b ? props[`${b}P`]  : props.p;
    const pt = b ? props[`${b}Pt`] : props.pt;
    const pb = b ? props[`${b}Pb`] : props.pb;
    const pl = b ? props[`${b}Pl`] : props.pl;
    const pr = b ? props[`${b}Pr`] : props.pr;
    const px = b ? props[`${b}Px`] : props.px;
    const py = b ? props[`${b}Py`] : props.py;
    if (p  !== undefined) c.push(`${pfx}p-${sp(p)}`);
    if (pt !== undefined) c.push(`${pfx}pt-${sp(pt)}`);
    if (pb !== undefined) c.push(`${pfx}pb-${sp(pb)}`);
    if (pl !== undefined) c.push(`${pfx}pl-${sp(pl)}`);
    if (pr !== undefined) c.push(`${pfx}pr-${sp(pr)}`);
    if (px !== undefined) c.push(`${pfx}px-${sp(px)}`);
    if (py !== undefined) c.push(`${pfx}py-${sp(py)}`);
  });

  // ── Positioning ──────────────────────────────────────────────────
  if (props.position) c.push(props.position);

  const insetVal = (v: LayoutProps["top"]) => {
    if (v === undefined) return undefined;
    if (typeof v === "number" && v < 0) return `[${v}px]`; // negative arbitrary
    return fv(v);
  };

  if (props.top    !== undefined) c.push(`top-${insetVal(props.top)}`);
  if (props.bottom !== undefined) c.push(`bottom-${insetVal(props.bottom)}`);
  if (props.left   !== undefined) c.push(`left-${insetVal(props.left)}`);
  if (props.right  !== undefined) c.push(`right-${insetVal(props.right)}`);
  if (props.inset  !== undefined) c.push(`inset-${insetVal(props.inset)}`);
  if (props.insetX !== undefined) c.push(`inset-x-${insetVal(props.insetX)}`);
  if (props.insetY !== undefined) c.push(`inset-y-${insetVal(props.insetY)}`);

  if (props.zIndex !== undefined) {
    const customZ: Record<number, string> = { 99999: "z-99999", 9999: "z-9999", 999: "z-999" };
    c.push(customZ[props.zIndex as number] ?? `z-${props.zIndex}`);
  }

  // ── Sizing — base ────────────────────────────────────────────────
  if (props.w !== undefined) c.push(`w-${sv(props.w)}`);
  if (props.h !== undefined) c.push(`h-${sv(props.h)}`);

  if (props.maxW !== undefined) {
    if (typeof props.maxW === "number") c.push("max-w-(--max-w)");
    else c.push(`max-w-${fv(props.maxW)}`);
  }
  if (props.maxH !== undefined) c.push(`max-h-${fv(props.maxH)}`);
  if (props.minW !== undefined) c.push(`min-w-${fv(props.minW)}`);
  if (props.minH !== undefined) c.push(`min-h-${fv(props.minH)}`);

  // ── Sizing — responsive ──────────────────────────────────────────
  (["sm", "md", "lg", "xl", "xxl"] as const).forEach((b) => {
    const w = props[`${b}W` as keyof LayoutProps];
    const h = props[`${b}H` as keyof LayoutProps];
    const mW = props[`${b}MaxW` as keyof LayoutProps];
    const bpCls = b === "xxl" ? "2xl" : b;
    if (w  !== undefined) c.push(`${bpCls}:w-${fv(w)}`);
    if (h  !== undefined) c.push(`${bpCls}:h-${fv(h)}`);
    if (mW !== undefined) {
      if (typeof mW === "number") c.push(`${bpCls}:max-w-(--${b}-max-w)`);
      else c.push(`${bpCls}:max-w-${fv(mW)}`);
    }
  });

  // ── Aspect ratio ─────────────────────────────────────────────────
  if (props.aspect) c.push(`aspect-${props.aspect}`);

  // ── Flex child ──────────────────────────────────────────────────
  if (props.flex !== undefined) {
    if (props.flex === 1) c.push("flex-1");
    else if (props.flex === "flex-1") c.push("flex-1");
    else if (props.flex === "shrink-0") c.push("shrink-0");
    else if (props.flex === "grow") c.push("grow");
    else c.push(String(props.flex));
  }
  if (props.shrink   !== undefined) c.push(`shrink-${props.shrink}`);
  if (props.grow     !== undefined) c.push(`grow-${props.grow}`);
  if (props.alignSelf) c.push(`self-${props.alignSelf}`);
  if (props.order    !== undefined) c.push(`order-${props.order}`);

  // ── Grid child ───────────────────────────────────────────────────
  if (props.colSpan  !== undefined) c.push(props.colSpan === "full" ? "col-span-full" : `col-span-${props.colSpan}`);
  if (props.rowSpan  !== undefined) c.push(props.rowSpan === "full" ? "row-span-full" : `row-span-${props.rowSpan}`);
  if (props.colStart !== undefined) c.push(`col-start-${props.colStart}`);
  if (props.colEnd   !== undefined) c.push(`col-end-${props.colEnd}`);

  // ── Gap (base + responsive) ──────────────────────────────────────
  BREAKPOINTS.forEach((b: BP) => {
    const pfx = b ? `${b === "xxl" ? "2xl" : b}:` : "";
    const g  = b ? props[`${b}Gap`]  : props.gap;
    const gx = b ? props[`${b}GapX`] : props.gapX;
    const gy = b ? props[`${b}GapY`] : props.gapY;
    if (g  !== undefined) c.push(`${pfx}gap-${sp(g)}`);
    if (gx !== undefined) c.push(`${pfx}gap-x-${sp(gx)}`);
    if (gy !== undefined) c.push(`${pfx}gap-y-${sp(gy)}`);
  });

  // ── Align & Justify (base + responsive) ─────────────────────────
  BREAKPOINTS.forEach((b: BP) => {
    const pfx = b ? `${b === "xxl" ? "2xl" : b}:` : "";
    const a  = b ? props[`${b}Align`]        : props.align;
    const j  = b ? props[`${b}Justify`]      : props.justify;
    const ji = b ? props[`${b}JustifyItems`] : props.justifyItems;
    if (a)  c.push(`${pfx}items-${a}`);
    if (j)  c.push(`${pfx}justify-${j}`);
    if (ji) c.push(`${pfx}justify-items-${ji}`);
  });

  // ── Display (base + responsive) ─────────────────────────────────
  BREAKPOINTS.forEach((b: BP) => {
    let d = b ? props[`${b}Display`] : props.display;
    if (d === "none") d = "hidden";
    if (d) c.push(b ? `${b === "xxl" ? "2xl" : b}:${d}` : String(d));
  });

  if (props.hiddenOn) c.push(`${props.hiddenOn === "xxl" ? "2xl" : props.hiddenOn}:hidden`);
  if (props.showFrom) c.push(`hidden ${props.showFrom === "xxl" ? "2xl" : props.showFrom}:block`); // hidden by default, shown at bp
  if (props.darkHidden) c.push("dark:hidden");
  if (props.darkBlock)  c.push("dark:block");

  // ── Transforms ──────────────────────────────────────────────────
  const mapTransform = (prefix: string, r?: RotateValue, s?: ScaleValue, tx?: TranslateValue, ty?: TranslateValue) => {
    const p = prefix ? `${prefix === "xxl" ? "2xl" : prefix}:` : "";
    if (r !== undefined) c.push(`${p}${r < 0 ? `-rotate-${Math.abs(r)}` : `rotate-${r}`}`);
    if (s !== undefined) c.push(`${p}scale-${s}`);
    if (tx !== undefined) {
      if (tx === "1/2-negative") c.push(`${p}-translate-x-1/2`);
      else c.push(`${p}${String(tx).startsWith("-") && tx !== "-full" && tx !== "-1/2" ? `-translate-x-${String(tx).slice(1)}` : `translate-x-${tx}`}`);
    }
    if (ty !== undefined) {
      if (ty === "1/2-negative") c.push(`${p}-translate-y-1/2`);
      else c.push(`${p}${String(ty).startsWith("-") && ty !== "-full" && ty !== "-1/2" ? `-translate-y-${String(ty).slice(1)}` : `translate-y-${ty}`}`);
    }
  };

  mapTransform("", props.rotate, props.scale, props.translateX, props.translateY);
  mapTransform("sm", props.smRotate, props.smScale, props.smTranslateX, props.smTranslateY);
  mapTransform("md", props.mdRotate, props.mdScale, props.mdTranslateX, props.mdTranslateY);
  mapTransform("lg", props.lgRotate, props.lgScale, props.lgTranslateX, props.lgTranslateY);
  mapTransform("xl", props.xlRotate, props.xlScale, props.xlTranslateX, props.xlTranslateY);
  mapTransform("xxl", props.xxlRotate, props.xxlScale, props.xxlTranslateX, props.xxlTranslateY);

  // ── Overflow ─────────────────────────────────────────────────────
  if (props.overflow)  c.push(`overflow-${props.overflow}`);
  if (props.overflowX) c.push(`overflow-x-${props.overflowX}`);
  if (props.overflowY) c.push(`overflow-y-${props.overflowY}`);
  if (props.scrollable) c.push("overflow-y-auto scrollbar-thin");

  // ── Object fit ───────────────────────────────────────────────────
  if (props.objectFit) c.push(`object-${props.objectFit}`);

  // ── Misc layout ─────────────────────────────────────────────────
  if (props.cursor)        c.push(`cursor-${props.cursor}`);
  if (props.pointerEvents) c.push(`pointer-events-${props.pointerEvents}`);
  if (props.userSelect)    c.push(`select-${props.userSelect}`);
  if (props.truncate)      c.push("truncate");
  if (props.lineClamp)     c.push(props.lineClamp === "none" ? "line-clamp-none" : `line-clamp-${props.lineClamp}`);
  if (props.whitespace)    c.push(`whitespace-${props.whitespace}`);
  if (props.wordBreak)     c.push(`break-${props.wordBreak}`);
  if (props.visible)       c.push("visible");
  if (props.invisible)     c.push("invisible");
  if (props.sr)            c.push("sr-only");
  if (props.noScrollbar)   c.push("no-scrollbar");

  // ── Transforms ──────────────────────────────────────────────────
  if (props.rotate    !== undefined) c.push(props.rotate < 0 ? `-rotate-${Math.abs(props.rotate)}` : `rotate-${props.rotate}`);
  if (props.scale     !== undefined) c.push(`scale-${props.scale}`);
  if (props.translateX !== undefined) {
    const v = String(props.translateX);
    c.push(v.startsWith("-") ? `-translate-x-${v.slice(1)}` : `translate-x-${v}`);
  }
  if (props.translateY !== undefined) {
    const v = String(props.translateY);
    if (v === "1/2-negative" || v === "-1/2") c.push("-translate-y-1/2");
    else c.push(v.startsWith("-") ? `-translate-y-${v.slice(1)}` : `translate-y-${v}`);
  }

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// getFlexClasses
// ─────────────────────────────────────────────────────────────────────────────

/** Converts FlexComponentProps to Tailwind classes (call alongside getLayoutClasses) */
export const getFlexClasses = (props: FlexComponentProps): string[] => {
  const c: string[] = [];

  c.push(props.inline ? "inline-flex" : "flex");

  if (props.fullWidth) c.push("w-full");
  if (props.center)    c.push("items-center", "justify-center");
  if (props.wrap) {
    c.push(typeof props.wrap === "string" ? `flex-${props.wrap}` : "flex-wrap");
  }

  const dirMap: Record<string, string> = {
    row: "flex-row", col: "flex-col",
    "row-reverse": "flex-row-reverse", "col-reverse": "flex-col-reverse",
  };
  const dir      = (v?: string) => v ? dirMap[v] ?? `flex-${v}` : undefined;
  if (props.direction)   push(c, dir(props.direction));
  if (props.smDirection) push(c, props.smDirection  ? `sm:${dir(props.smDirection)}`  : undefined);
  if (props.mdDirection) push(c, props.mdDirection  ? `md:${dir(props.mdDirection)}`  : undefined);
  if (props.lgDirection) push(c, props.lgDirection  ? `lg:${dir(props.lgDirection)}`  : undefined);
  if (props.xlDirection) push(c, props.xlDirection  ? `xl:${dir(props.xlDirection)}`  : undefined);

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// getGridClasses
// ─────────────────────────────────────────────────────────────────────────────

/** Converts GridComponentProps to Tailwind classes */
export const getGridClasses = (props: GridComponentProps): string[] => {
  const c: string[] = [];

  c.push(props.inline ? "inline-grid" : "grid");

  const gridCols = (v?: string | number) =>
    v !== undefined ? (v === "none" || v === "subgrid" ? `grid-cols-${v}` : `grid-cols-${v}`) : undefined;

  push(c, gridCols(props.cols));
  if (props.smCols) c.push(`sm:grid-cols-${props.smCols}`);
  if (props.mdCols) c.push(`md:grid-cols-${props.mdCols}`);
  if (props.lgCols) c.push(`lg:grid-cols-${props.lgCols}`);
  if (props.xlCols) c.push(`xl:grid-cols-${props.xlCols}`);

  if (props.rows)     c.push(`grid-rows-${props.rows}`);
  if (props.autoFlow) c.push(`grid-flow-${props.autoFlow}`);

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// getTypographyClasses
// ─────────────────────────────────────────────────────────────────────────────

/** Semantic color → Tailwind text utilities */
const SEMANTIC_TEXT: Record<string, string> = {
  default:  "text-gray-900 dark:text-white",
  muted:    "text-gray-500 dark:text-gray-400",
  subtle:   "text-gray-400 dark:text-gray-500",
  inverse:  "text-white",
  brand:    "text-brand-500",
  error:    "text-error-500",
  success:  "text-success-500",
  warning:  "text-warning-500",
  dark:     "text-white/90",
  inherit:  "",
};

/**
 * Converts TypographyProps to Tailwind classes.
 * Handles semantic color tokens, responsive sizes, and all text utilities.
 */
export const getTypographyClasses = (props: TypographyProps): string[] => {
  const c: string[] = [];

  // ── Size (base + responsive) ─────────────────────────────────────
  if (props.size)    c.push(`text-${fs(props.size)}`);
  if (props.smSize)  c.push(`sm:text-${fs(props.smSize)}`);
  if (props.mdSize)  c.push(`md:text-${fs(props.mdSize)}`);
  if (props.lgSize)  c.push(`lg:text-${fs(props.lgSize)}`);
  if (props.xlSize)  c.push(`xl:text-${fs(props.xlSize)}`);

  // ── Weight ───────────────────────────────────────────────────────
  if (props.weight)    c.push(`font-${props.weight}`);
  if (props.smWeight)  c.push(`sm:font-${props.smWeight}`);
  if (props.lgWeight)  c.push(`lg:font-${props.lgWeight}`);

  // ── Color ────────────────────────────────────────────────────────
  if (props.color && SEMANTIC_TEXT[props.color]) c.push(SEMANTIC_TEXT[props.color]);
  if (props.textColor) c.push(`text-${props.textColor}`);
  if (props.darkColor) c.push(`dark:text-${props.darkColor}`);

  // ── Alignment ─────────────────────────────────────────────────
  if (props.textAlign)    c.push(`text-${props.textAlign}`);
  if (props.smTextAlign)  c.push(`sm:text-${props.smTextAlign}`);
  if (props.mdTextAlign)  c.push(`md:text-${props.mdTextAlign}`);
  if (props.lgTextAlign)  c.push(`lg:text-${props.lgTextAlign}`);
  if (props.xlTextAlign)  c.push(`xl:text-${props.xlTextAlign}`);

  // ── Decoration & transform ───────────────────────────────────────
  if (props.transform)   c.push(props.transform);
  if (props.decoration)  c.push(props.decoration);
  if (props.tracking)    c.push(`tracking-${fv(props.tracking)}`);
  if (props.leading)     c.push(`leading-${fv(props.leading)}`);

  // ── Misc ─────────────────────────────────────────────────────────
  if (props.truncate)  c.push("truncate");
  if (props.lineClamp) c.push(props.lineClamp === "none" ? "line-clamp-none" : `line-clamp-${props.lineClamp}`);
  if (props.italic)    c.push("italic");
  if (props.noWrap)    c.push("whitespace-nowrap");
  if (props.mono)      c.push("font-mono");

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// getVisualClasses
// ─────────────────────────────────────────────────────────────────────────────

/** bg prop → Tailwind class (light + optional dark) */
const BG_MAP: Record<string, string> = {
  white:            "bg-white",
  transparent:      "bg-transparent",
  "gray-50":        "bg-gray-50",
  "gray-100":       "bg-gray-100",
  "gray-200":       "bg-gray-200",
  "gray-800":       "bg-gray-800",
  "gray-900":       "bg-gray-900",
  "brand-50":       "bg-brand-50",
  "brand-500":      "bg-brand-500",
  "brand-600":      "bg-brand-600",
  "error-50":       "bg-error-50",
  "success-50":     "bg-success-50",
  "warning-50":     "bg-warning-50",
  "dark-900":       "bg-dark-900",
  "white/[0.03]":   "bg-white/[0.03]",
  "white/[0.05]":   "bg-white/[0.05]",
  "white/[0.10]":   "bg-white/[0.10]",
  // shorthand aliases
  surface:          "bg-gray-100 dark:bg-gray-900",
};

const DARK_BG_MAP: Record<string, string> = {
  white:            "dark:bg-white",
  transparent:      "dark:bg-transparent",
  "gray-50":        "dark:bg-gray-50",
  "gray-100":       "dark:bg-gray-100",
  "gray-200":       "dark:bg-gray-200",
  "gray-800":       "dark:bg-gray-800",
  "gray-900":       "dark:bg-gray-900",
  "brand-500":      "dark:bg-brand-500",
  "error-50":       "dark:bg-error-50",
  "dark-900":       "dark:bg-dark-900",
  "white/[0.03]":   "dark:bg-white/[0.03]",
  "white/[0.05]":   "dark:bg-white/[0.05]",
  "white/[0.10]":   "dark:bg-white/[0.10]",
};

/** Semantic text-color within VisualProps */
const VISUAL_COLOR_MAP: Record<string, string> = SEMANTIC_TEXT;

/**
 * Converts VisualProps to Tailwind classes.
 * Handles backgrounds, borders, rounded, shadow, ring, opacity,
 * transitions, divide, fill/stroke, and animation.
 */
export const getVisualClasses = (props: VisualProps): string[] => {
  const c: string[] = [];

  // ── Background ──────────────────────────────────────────────────
  if (props.bg)     push(c, BG_MAP[props.bg]);
  if (props.darkBg) push(c, DARK_BG_MAP[props.darkBg]);

  // ── Text color (semantic) ────────────────────────────────────────
  if (props.color) {
    const cls = VISUAL_COLOR_MAP[props.color] || `text-${props.color}`;
    push(c, cls);
  }

  // ── Borders ──────────────────────────────────────────────────────
  const darkBorderClass = props.darkBorderColor
    ? `dark:border-${props.darkBorderColor}`
    : props.darkBorder === "gray-700"
      ? "dark:border-gray-700"
      : "dark:border-gray-800";

  const makeBorderColor = (color?: string) =>
    color && color !== "transparent"
      ? `border-${color} ${darkBorderClass}`
      : color === "transparent"
        ? "border-transparent"
        : `border-gray-200 ${darkBorderClass}`;

  const borderColor = typeof props.border === "string"
    ? props.border
    : props.borderColor;

  if (props.border)       c.push(`border ${makeBorderColor(borderColor)}`);
  if (props.borderTop) {
    const col = typeof props.borderTop === "string" ? props.borderTop : borderColor;
    c.push(`border-t ${makeBorderColor(col)}`);
  }
  if (props.borderBottom) {
    const col = typeof props.borderBottom === "string" ? props.borderBottom : borderColor;
    c.push(`border-b ${makeBorderColor(col)}`);
  }
  if (props.borderLeft) {
    const col = typeof props.borderLeft === "string" ? props.borderLeft : borderColor;
    c.push(`border-l ${makeBorderColor(col)}`);
  }
  if (props.borderRight) {
    const col = typeof props.borderRight === "string" ? props.borderRight : borderColor;
    c.push(`border-r ${makeBorderColor(col)}`);
  }

  if (props.borderWidth !== undefined) c.push(`border-${props.borderWidth}`);

  if (props.lgBorderTop === 0)        c.push("lg:border-t-0");
  else if (props.lgBorderTop)         c.push(`lg:border-t ${makeBorderColor(borderColor)}`);
 
  if (props.lgBorderBottom === 0)     c.push("lg:border-b-0");
  else if (props.lgBorderBottom)      c.push(`lg:border-b ${makeBorderColor(borderColor)}`);
  if (props.lgBorderRight === 0)      c.push("lg:border-r-0");
  else if (props.lgBorderRight)       c.push(`lg:border-r ${makeBorderColor(borderColor)}`);
 
  if (props.lgBorderLeft === 0)       c.push("lg:border-l-0");
  else if (props.lgBorderLeft)        c.push(`lg:border-l ${makeBorderColor(borderColor)}`);

  // ── Border radius ────────────────────────────────────────────────
  if (props.rounded)   c.push(`rounded-${props.rounded}`);
  if (props.roundedT)  c.push(`rounded-t-${props.roundedT}`);
  if (props.roundedB)  c.push(`rounded-b-${props.roundedB}`);
  if (props.roundedL)  c.push(`rounded-l-${props.roundedL}`);
  if (props.roundedR)  c.push(`rounded-r-${props.roundedR}`);
  if (props.roundedTL) c.push(`rounded-tl-${props.roundedTL}`);
  if (props.roundedTR) c.push(`rounded-tr-${props.roundedTR}`);
  if (props.roundedBL) c.push(`rounded-bl-${props.roundedBL}`);
  if (props.roundedBR) c.push(`rounded-br-${props.roundedBR}`);
  if (props.smRounded) c.push(`sm:rounded-${props.smRounded}`);
  if (props.lgRounded) c.push(`lg:rounded-${props.lgRounded}`);

  // ── Shadow ───────────────────────────────────────────────────────
  if (props.shadow && props.shadow !== "none") {
    const shadowMap: Record<string, string> = {
      xs: "shadow-theme-xs", sm: "shadow-theme-sm",
      "theme-xs": "shadow-theme-xs", "theme-sm": "shadow-theme-sm",
      "theme-md": "shadow-theme-md", "theme-lg": "shadow-theme-lg",
      "theme-xl": "shadow-theme-xl",
    };
    c.push(shadowMap[props.shadow] ?? `shadow-${props.shadow}`);
  }

  // ── Ring ─────────────────────────────────────────────────────────
  if (props.ring) {
    c.push(typeof props.ring === "number" ? `ring-${props.ring}` : "ring");
    if (props.ringColor) c.push(`ring-${props.ringColor}`);
  }
  if (props.focusRing) {
    const rw = typeof props.focusRing === "number" ? props.focusRing : 3;
    c.push(`focus:ring-${rw}`);
    if (props.focusRingColor) c.push(`focus:ring-${props.focusRingColor}`);
  }

  // ── Outline ──────────────────────────────────────────────────────
  if (props.outline)      c.push(`outline-${props.outline}`);
  if (props.focusOutline) c.push(`focus:outline-${props.focusOutline}`);

  // ── Opacity ──────────────────────────────────────────────────────
  if (props.opacity      !== undefined) c.push(`opacity-${props.opacity}`);
  if (props.hoverOpacity !== undefined) c.push(`hover:opacity-${props.hoverOpacity}`);

  // ── Backdrop blur ────────────────────────────────────────────────
  if (props.backdropBlur && props.backdropBlur !== "none")
    c.push(`backdrop-blur-${props.backdropBlur}`);

  // ── Transition / animation ───────────────────────────────────────
  if (props.transition) {
    c.push(
      props.transition === true || props.transition === "all"
        ? "transition-all"
        : `transition-${props.transition}`
    );
    if (props.duration) c.push(`duration-${props.duration}`);
    if (props.easing)   c.push(`ease-${props.easing}`);
  }
  if (props.animation && props.animation !== "none") {
    c.push(`animate-${props.animation}`);
  }

  // ── Divide ───────────────────────────────────────────────────────
  if (props.divideY !== undefined) {
    c.push(`divide-y-${props.divideY}`);
    if (props.divideColor) c.push(`divide-${props.divideColor} dark:divide-${props.divideColor}`);
  }
  if (props.divideX !== undefined) {
    c.push(`divide-x-${props.divideX}`);
    if (!props.divideY && props.divideColor)
      c.push(`divide-${props.divideColor} dark:divide-${props.divideColor}`);
  }

  // ── Fill / stroke (SVG) ──────────────────────────────────────────
  if (props.fill)   c.push(`fill-${props.fill}`);
  if (props.stroke) c.push(`stroke-${props.stroke}`);

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// getInteractiveClasses
// ─────────────────────────────────────────────────────────────────────────────

/** Converts InteractiveProps to Tailwind hover/focus/active/disabled classes */
export const getInteractiveClasses = (props: InteractiveProps): string[] => {
  const c: string[] = [];

  // ── Hover ────────────────────────────────────────────────────────
  if (props.hoverBg)        c.push(`hover:bg-${props.hoverBg}`);
  if (props.hoverColor)     c.push(`hover:text-${props.hoverColor}`);
  if (props.hoverBorder)    c.push(`hover:border-${props.hoverBorder}`);
  if (props.hoverShadow)    c.push(`hover:shadow-${props.hoverShadow}`);
  if (props.hoverScale)     c.push(`hover:scale-${props.hoverScale}`);
  if (props.hoverUnderline) c.push("hover:underline");

  if (props.darkHoverBg)    c.push(`dark:hover:bg-${props.darkHoverBg}`);
  if (props.darkHoverColor) c.push(`dark:hover:text-${props.darkHoverColor}`);

  // ── Focus ────────────────────────────────────────────────────────
  if (props.focusBg)          c.push(`focus:bg-${props.focusBg}`);
  if (props.focusColor)       c.push(`focus:text-${props.focusColor}`);
  if (props.focusBorderColor) c.push(`focus:border-${props.focusBorderColor}`);

  // ── Active ───────────────────────────────────────────────────────
  if (props.activeBg)    c.push(`active:bg-${props.activeBg}`);
  if (props.activeScale) c.push(`active:scale-${props.activeScale}`);

  // ── Disabled ─────────────────────────────────────────────────────
  if (props.disabled || props.disabledOpacity !== undefined) {
    const opacityClass = props.disabledOpacity
      ? `disabled:opacity-${props.disabledOpacity}`
      : "disabled:opacity-50";
    const cursorClass = `disabled:cursor-${props.disabledCursor ?? "not-allowed"}`;
    c.push(opacityClass, cursorClass);
  }

  return c;
};

// ─────────────────────────────────────────────────────────────────────────────
// extractDOMProps
// ─────────────────────────────────────────────────────────────────────────────

/**
 * All custom prop keys — used to filter them out before spreading onto DOM elements.
 * Keep in sync with CommonProps.ts whenever new props are added.
 */
const CUSTOM_PROPS = new Set<string>([
  // Polymorphic
  "as",
  // Margin — base
  "m", "mt", "mb", "ml", "mr", "mx", "my",
  // Margin — sm
  "smM", "smMt", "smMb", "smMl", "smMr", "smMx", "smMy",
  // Margin — md
  "mdM", "mdMt", "mdMb", "mdMl", "mdMr", "mdMx", "mdMy",
  // Margin — lg
  "lgM", "lgMt", "lgMb", "lgMl", "lgMr", "lgMx", "lgMy",
  // Margin — xl
  "xlM", "xlMt", "xlMb", "xlMl", "xlMr", "xlMx", "xlMy",
  // Margin — xxl
  "xxlM", "xxlMt", "xxlMb", "xxlMl", "xxlMr", "xxlMx", "xxlMy",
  // Padding — base
  "p", "pt", "pb", "pl", "pr", "px", "py",
  // Padding — sm
  "smP", "smPt", "smPb", "smPl", "smPr", "smPx", "smPy",
  // Padding — md
  "mdP", "mdPt", "mdPb", "mdPl", "mdPr", "mdPx", "mdPy",
  // Padding — lg
  "lgP", "lgPt", "lgPb", "lgPl", "lgPr", "lgPx", "lgPy",
  // Padding — xl
  "xlP", "xlPt", "xlPb", "xlPl", "xlPr", "xlPx", "xlPy",
  // Padding — xxl
  "xxlP", "xxlPt", "xxlPb", "xxlPl", "xxlPr", "xxlPx", "xxlPy",
  // Positioning
  "position", "top", "bottom", "left", "right", "inset", "insetX", "insetY", "zIndex",
  // Sizing — base
  "w", "h", "maxW", "maxH", "minW", "minH",
  // Sizing — responsive
  "smW", "smH", "mdW", "mdH", "lgW", "lgH", "xlW", "xlH", "xxlW", "xxlH",
  "smMaxW", "mdMaxW", "lgMaxW", "xlMaxW", "xxlMaxW",
  // Aspect
  "aspect",
  // Flex child
  "flex", "shrink", "grow", "alignSelf", "order",
  // Grid child
  "colSpan", "rowSpan", "colStart", "colEnd",
  // Gap — base
  "gap", "gapX", "gapY",
  // Gap — responsive
  "smGap", "smGapX", "smGapY",
  "mdGap", "mdGapX", "mdGapY",
  "lgGap", "lgGapX", "lgGapY",
  "xlGap", "xlGapX", "xlGapY",
  "xxlGap", "xxlGapX", "xxlGapY",
  // Align & Justify
  "align", "smAlign", "mdAlign", "lgAlign", "xlAlign",
  "justify", "smJustify", "mdJustify", "lgJustify", "xlJustify",
  "justifyItems", "lgJustifyItems",
  // Display
  "display", "smDisplay", "mdDisplay", "lgDisplay", "xlDisplay", "xxlDisplay",
  "hiddenOn", "showFrom", "darkHidden", "darkBlock",
  // Overflow
  "overflow", "overflowX", "overflowY", "scrollable",
  // Object
  "objectFit",
  // Misc layout
  "cursor", "pointerEvents", "userSelect", "truncate", "lineClamp",
  "whitespace", "wordBreak", "visible", "invisible", "sr", "noScrollbar",
  // Transforms
  "rotate", "scale", "translateX", "translateY",
  "smRotate", "mdRotate", "lgRotate", "xlRotate", "xxlRotate",
  "smScale", "mdScale", "lgScale", "xlScale", "xxlScale",
  "smTranslateX", "mdTranslateX", "lgTranslateX", "xlTranslateX", "xxlTranslateX",
  "smTranslateY", "mdTranslateY", "lgTranslateY", "xlTranslateY", "xxlTranslateY",
  // VisualProps
  "bg", "darkBg", "color",
  "border", "borderTop", "borderBottom", "borderLeft", "borderRight",
  "borderColor", "darkBorder", "darkBorderColor", "borderWidth",
  "lgBorderTop", "lgBorderBottom", "lgBorderRight", "lgBorderLeft",
  "rounded", "roundedT", "roundedB", "roundedL", "roundedR",
  "roundedTL", "roundedTR", "roundedBL", "roundedBR", "smRounded", "lgRounded",
  "shadow",
  "ring", "ringColor", "focusRing", "focusRingColor",
  "outline", "focusOutline",
  "opacity", "hoverOpacity",
  "backdropBlur",
  "transition", "duration", "easing", "animation",
  "divideY", "divideX", "divideColor",
  "fill", "stroke",
  // TypographyProps
  "size", "smSize", "mdSize", "lgSize", "xlSize",
  "weight", "smWeight", "lgWeight",
  "textAlign", "smTextAlign", "mdTextAlign", "lgTextAlign", "xlTextAlign",
  "textColor", "darkColor",
  "tracking", "leading",
  "decoration", "transform",
  "italic", "noWrap", "mono",
  // InteractiveProps
  "hoverBg", "hoverColor", "hoverBorder", "hoverShadow", "hoverScale", "hoverUnderline",
  "darkHoverBg", "darkHoverColor",
  "focusBg", "focusColor", "focusBorderColor",
  "activeBg", "activeScale",
  "disabled", "disabledOpacity", "disabledCursor",
  // FlexComponentProps
  "direction", "smDirection", "mdDirection", "lgDirection", "xlDirection",
  "wrap", "inline", "fullWidth", "fullHeight", "center",
  // GridComponentProps
  "cols", "smCols", "mdCols", "lgCols", "xlCols",
  "rows", "autoFlow",
  // StackProps
  "spacing", "smSpacing", "lgSpacing", "divider", "horizontal",
  // SurfaceProps
  "variant",
  // Shorthands & Misc
  "mobileFullWidth", "alignText",
]);

/**
 * Strips all custom UI-system props from an object so the remainder
 * can safely be spread onto a native DOM element without React warnings.
 */
export const extractDOMProps = (props: Record<string, any>): Record<string, any> => {
  const domProps: Record<string, any> = {};
  for (const key in props) {
    // Filtro insensible a mayúsculas para atrapar smleft, smLeft, etc.
    const isResponsive = /^(sm|md|lg|xl|2xl)/i.test(key);
    if (!CUSTOM_PROPS.has(key) && !isResponsive) {
      domProps[key] = props[key];
    }
  }
  return domProps;
};

// ─────────────────────────────────────────────────────────────────────────────
// cn — convenience composer
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Merges class arrays and user className into a single trimmed string.
 * Use at the end of every atom's render to combine generated + override classes.
 *
 * @example
 * const cls = cn(getLayoutClasses(props), getVisualClasses(props), props.className);
 */
export const cn = (...segments: (string | string[] | undefined | null | false)[]): string =>
  segments
    .flat()
    .filter(Boolean)
    .join(" ")
    .trim();
