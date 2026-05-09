import type React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// Primitive scales
// ─────────────────────────────────────────────────────────────────────────────

export type PolymorphicTag =
  | "div" | "span" | "ul" | "ol" | "li" | "p" | "a"
  | "header" | "footer" | "nav" | "section" | "main" | "aside" | "article"
  | "button" | "form" | "label" | "fieldset" | "figure" | "figcaption"
  | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

/** Tailwind spacing scale (margin / gap) — includes half-steps used in practice */
export type SpacingScale =
  | 0 | 0.5 | 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 5 | 6 | 7 | 8
  | 9 | 10 | 11 | 12 | 14 | 16 | 20 | 24 | 28 | 32 | 36 | 40
  | 44 | 48 | 52 | 56 | 60 | 64 | 72 | 80 | 96 | "auto" | "px"
  | number | (string & {}); // allow arbitrary values like "[17px]" or "10vw"

/** Padding scale — same values as SpacingScale */
export type PaddingScale = SpacingScale;

/** Generic size value — keyword or arbitrary pixel number */
export type SizeValue =
  | "full" | "auto" | "screen" | "svh" | "dvh"
  | "min" | "max" | "fit"
  | "1/2" | "1/3" | "2/3" | "1/4" | "3/4"
  | "1/5" | "2/5" | "3/5" | "4/5"
  | "1/6" | "5/6"
  | "1/12" | "2/12" | "3/12" | "4/12" | "6/12" | "8/12" | "9/12" | "10/12" | "11/12"
  | number | (string & {}); // treated as arbitrary px [Npx] or custom string [value]

export type GapScale = SpacingScale;

export type BreakpointPrefix = "sm" | "md" | "lg" | "xl" | "2xl";

// ─────────────────────────────────────────────────────────────────────────────
// Typography
// ─────────────────────────────────────────────────────────────────────────────

/** All text sizes available in the project (Tailwind + custom theme sizes) */
export type FontSize =
  | "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl"
  // theme custom sizes
  | "theme-xs" | "theme-sm" | "theme-md" | "theme-lg" | "theme-xl"
  | "title-sm" | "title-md" | "title-lg" | "title-xl" | "title-2xl"
  | (string & {}); // allow "[17px]", etc.

export type FontWeight =
  | "thin" | "extralight" | "light" | "normal"
  | "medium" | "semibold" | "bold" | "extrabold" | "black";

export type TextAlign = "left" | "center" | "right" | "justify" | "start" | "end";

export type TextTransform = "uppercase" | "lowercase" | "capitalize" | "normal-case";

export type TextDecoration =
  | "underline" | "overline" | "line-through" | "no-underline";

export type LineHeight =
  | "none" | "tight" | "snug" | "normal" | "relaxed" | "loose"
  | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | (string & {});

export type LetterSpacing =
  | "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";

export type TextColor =
  // grays
  | "gray-50" | "gray-100" | "gray-200" | "gray-300" | "gray-400"
  | "gray-500" | "gray-600" | "gray-700" | "gray-800" | "gray-900"
  // brand
  | "brand-400" | "brand-500" | "brand-600" | "brand-700" | "brand-800"
  // semantic
  | "error-400" | "error-500" | "error-600"
  | "success-400" | "success-500" | "success-600"
  | "warning-400" | "warning-500" | "warning-600"
  // misc
  | "white" | "black" | "current" | "transparent"
  | "blue-600" | "yellow-600" | "red-500"
  // dark-mode / opacity aliases used in project
  | "white/90" | "white/70" | "white/50" | "white/30"
  | (string & {});

/** Convenience alias — semantic text color tokens */
export type SemanticTextColor =
  | "default"   // gray-900 dark:white
  | "muted"     // gray-500 dark:gray-400
  | "subtle"    // gray-400 dark:gray-500
  | "inverse"   // white
  | "brand"     // brand-500
  | "error"     // error-500
  | "success"   // success-500
  | "warning"   // warning-500
  | "dark"      // white/90 (on dark surfaces)
  | "inherit"
  | (string & {});

// ─────────────────────────────────────────────────────────────────────────────
// Visual / appearance
// ─────────────────────────────────────────────────────────────────────────────

export type BackgroundColor =
  | "white" | "transparent"
  | "gray-50" | "gray-100" | "gray-200" | "gray-800" | "gray-900"
  | "brand-50" | "brand-500" | "brand-600"
  | "error-50" | "success-50" | "warning-50"
  | "dark-900"
  // opacity utilities common in project
  | "white/[0.03]" | "white/[0.05]" | "white/[0.10]"
  | (string & {});

export type BorderRadius =
  | "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";

export type BoxShadow =
  | "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl"
  | "theme-xs" | "theme-sm" | "theme-md" | "theme-lg" | "theme-xl";

export type RingWidth = 1 | 2 | 3 | 4;
export type RingColor =
  | "brand-300" | "brand-500" | "brand-500/10" | "brand-500/20"
  | "gray-300" | "gray-700"
  | "error-300" | "error-500"
  | "transparent";

export type BorderColor =
  | "gray-100" | "gray-200" | "gray-300" | "gray-400"
  | "gray-700" | "gray-800"
  | "brand-300" | "brand-800"
  | "transparent"
  | (string & {});

export type OutlineStyle = "none" | "hidden" | "solid" | "dashed";

// ─────────────────────────────────────────────────────────────────────────────
// Layout helpers
// ─────────────────────────────────────────────────────────────────────────────

export type DisplayValue =
  | "block" | "inline-block" | "inline" | "inline-flex"
  | "flex" | "grid" | "none" | "hidden" | "contents" | "table" | "table-cell";

export type FlexDirection = "row" | "col" | "row-reverse" | "col-reverse";
export type FlexWrap     = "wrap" | "nowrap" | "wrap-reverse";
export type FlexValue    = 1 | "auto" | "initial" | "none" | "flex-1" | "shrink-0" | "grow";

export type JustifyContent =
  | "start" | "end" | "center" | "between" | "around" | "evenly" | "normal";
export type JustifyItems  = "start" | "end" | "center" | "stretch";
export type AlignItems    = "start" | "end" | "center" | "baseline" | "stretch";
export type AlignSelf     = "auto" | "start" | "end" | "center" | "baseline" | "stretch";

export type GridCols =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12
  | "none" | "subgrid";
export type ColSpan  =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full";
export type RowSpan  = 1 | 2 | 3 | 4 | 5 | 6 | "full";

export type PositionValue = "relative" | "absolute" | "fixed" | "sticky" | "static";

export type InsetValue =
  | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24
  | "auto" | "full" | "1/2" | "px"
  | number | (string & {});

export type ZIndex = 0 | 1 | 10 | 20 | 30 | 40 | 50 | 100 | 999 | 9999 | 99999;

export type OverflowValue = "hidden" | "auto" | "visible" | "scroll" | "clip";

export type ObjectFit = "contain" | "cover" | "fill" | "none" | "scale-down";

export type AspectRatio =
  | "auto" | "square" | "video"
  | "4/3" | "3/2" | "16/9" | "21/9";

// ─────────────────────────────────────────────────────────────────────────────
// Interaction / motion
// ─────────────────────────────────────────────────────────────────────────────

export type CursorValue =
  | "auto" | "default" | "pointer" | "wait" | "text"
  | "move" | "not-allowed" | "grab" | "grabbing" | "zoom-in" | "zoom-out";

export type TransitionProperty =
  | "all" | "colors" | "opacity" | "shadow" | "transform" | "none";

export type TransitionDuration = 75 | 100 | 150 | 200 | 300 | 500 | 700 | 1000;
export type TransitionEasing   = "linear" | "in" | "out" | "in-out";

export type AnimationValue =
  | "none" | "spin" | "ping" | "pulse" | "bounce" | "fadeIn";

export type RotateValue     = 0 | 45 | 90 | 135 | 180 | 270 | -45 | -90 | -180;
export type ScaleValue      = 0 | 50 | 75 | 90 | 95 | 100 | 105 | 110 | 125 | 150;
export type TranslateValue  =
  | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24
  | "full" | "1/2" | "-full" | "-1/2"
  | "1/2-negative"; // → -translate-y-1/2 / -translate-x-1/2

// ─────────────────────────────────────────────────────────────────────────────
// LayoutProps — full responsive prop set
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Common layout props for all UI atoms.
 * Every category supports sm / md / lg / xl / 2xl breakpoints
 * via the `{bp}PropName` convention (e.g. `lgGap`, `smDisplay`).
 * Never pass raw `className` for layout — use these props instead.
 */
export interface LayoutProps {
  // ── Polymorphism ───────────────────────────────────────────────
  as?: PolymorphicTag;

  // ── Margin — base ──────────────────────────────────────────────
  m?: SpacingScale;  mt?: SpacingScale; mb?: SpacingScale;
  ml?: SpacingScale; mr?: SpacingScale; mx?: SpacingScale; my?: SpacingScale;

  // ── Margin — sm ────────────────────────────────────────────────
  smM?: SpacingScale;  smMt?: SpacingScale; smMb?: SpacingScale;
  smMl?: SpacingScale; smMr?: SpacingScale; smMx?: SpacingScale; smMy?: SpacingScale;

  // ── Margin — md ────────────────────────────────────────────────
  mdM?: SpacingScale;  mdMt?: SpacingScale; mdMb?: SpacingScale;
  mdMl?: SpacingScale; mdMr?: SpacingScale; mdMx?: SpacingScale; mdMy?: SpacingScale;

  // ── Margin — lg ────────────────────────────────────────────────
  lgM?: SpacingScale;  lgMt?: SpacingScale; lgMb?: SpacingScale;
  lgMl?: SpacingScale; lgMr?: SpacingScale; lgMx?: SpacingScale; lgMy?: SpacingScale;

  // ── Margin — xl ────────────────────────────────────────────────
  xlM?: SpacingScale;  xlMt?: SpacingScale; xlMb?: SpacingScale;
  xlMl?: SpacingScale; xlMr?: SpacingScale; xlMx?: SpacingScale; xlMy?: SpacingScale;

  // ── Padding — base ─────────────────────────────────────────────
  p?: PaddingScale;  pt?: PaddingScale; pb?: PaddingScale;
  pl?: PaddingScale; pr?: PaddingScale; px?: PaddingScale; py?: PaddingScale;

  // ── Padding — sm ───────────────────────────────────────────────
  smP?: PaddingScale;  smPt?: PaddingScale; smPb?: PaddingScale;
  smPl?: PaddingScale; smPr?: PaddingScale; smPx?: PaddingScale; smPy?: PaddingScale;

  // ── Padding — md ───────────────────────────────────────────────
  mdP?: PaddingScale;  mdPt?: PaddingScale; mdPb?: PaddingScale;
  mdPl?: PaddingScale; mdPr?: PaddingScale; mdPx?: PaddingScale; mdPy?: PaddingScale;

  // ── Padding — lg ───────────────────────────────────────────────
  lgP?: PaddingScale;  lgPt?: PaddingScale; lgPb?: PaddingScale;
  lgPl?: PaddingScale; lgPr?: PaddingScale; lgPx?: PaddingScale; lgPy?: PaddingScale;

  // ── Padding — xl ───────────────────────────────────────────────
  xlP?: PaddingScale;  xlPt?: PaddingScale; xlPb?: PaddingScale;
  xlPl?: PaddingScale; xlPr?: PaddingScale; xlPx?: PaddingScale; xlPy?: PaddingScale;

  // ── Padding — xxl ──────────────────────────────────────────────
  xxlP?: PaddingScale;  xxlPt?: PaddingScale; xxlPb?: PaddingScale;
  xxlPl?: PaddingScale; xxlPr?: PaddingScale; xxlPx?: PaddingScale; xxlPy?: PaddingScale;

  // ── Positioning ────────────────────────────────────────────────
  position?: PositionValue;
  top?:      InsetValue;
  bottom?:   InsetValue;
  left?:     InsetValue;
  right?:    InsetValue;
  inset?:    InsetValue; // → inset-{v} (all sides)
  insetX?:   InsetValue; // → inset-x-{v}
  insetY?:   InsetValue; // → inset-y-{v}
  zIndex?:   ZIndex;

  // ── Sizing — base ──────────────────────────────────────────────
  w?: SizeValue;  h?: SizeValue;
  maxW?:  "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "full" | "screen" | "none" | number | (string & {});
  maxH?:  SizeValue | number | (string & {});
  minW?:  0 | "full" | number | (string & {});
  minH?:  0 | "full" | "screen" | number | (string & {});

  // ── Sizing — responsive ────────────────────────────────────────
  smW?:  SizeValue; smH?:  SizeValue;
  mdW?:  SizeValue; mdH?:  SizeValue;
  lgW?:  SizeValue; lgH?:  SizeValue;
  xlW?:  SizeValue; xlH?:  SizeValue;
  xxlW?: SizeValue; xxlH?: SizeValue;

  smMaxW?: LayoutProps["maxW"]; mdMaxW?: LayoutProps["maxW"];
  lgMaxW?: LayoutProps["maxW"]; xlMaxW?: LayoutProps["maxW"];
  xxlMaxW?: LayoutProps["maxW"];

  // ── Aspect ratio ───────────────────────────────────────────────
  aspect?: AspectRatio;

  // ── Flex child props ───────────────────────────────────────────
  flex?:      FlexValue;
  shrink?:    0 | 1;
  grow?:      0 | 1;
  alignSelf?: AlignSelf;
  order?:     1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "first" | "last" | "none";

  // ── Grid child props ───────────────────────────────────────────
  colSpan?: ColSpan;
  rowSpan?: RowSpan;
  colStart?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | "auto";
  colEnd?:   1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | "auto";

  // ── Gap — base ─────────────────────────────────────────────────
  gap?:  GapScale; gapX?:  GapScale; gapY?:  GapScale;

  // ── Gap — responsive ───────────────────────────────────────────
  smGap?:  GapScale; smGapX?:  GapScale; smGapY?:  GapScale;
  mdGap?:  GapScale; mdGapX?:  GapScale; mdGapY?:  GapScale;
  lgGap?:  GapScale; lgGapX?:  GapScale; lgGapY?:  GapScale;
  xlGap?:  GapScale; xlGapX?:  GapScale; xlGapY?:  GapScale;
  xxlGap?: GapScale; xxlGapX?: GapScale; xxlGapY?: GapScale;

  // ── Align & Justify — responsive ──────────────────────────────
  align?:      AlignItems;
  smAlign?:    AlignItems; mdAlign?:    AlignItems;
  lgAlign?:    AlignItems; xlAlign?:    AlignItems;

  justify?:    JustifyContent;
  smJustify?:  JustifyContent; mdJustify?:  JustifyContent;
  lgJustify?:  JustifyContent; xlJustify?:  JustifyContent;

  justifyItems?:    JustifyItems;
  lgJustifyItems?:  JustifyItems;

  // ── Display — responsive ───────────────────────────────────────
  display?:    DisplayValue;
  smDisplay?:  DisplayValue; mdDisplay?:  DisplayValue;
  lgDisplay?:  DisplayValue; xlDisplay?:  DisplayValue;
  xxlDisplay?: DisplayValue;

  /** Hide the element at and above this breakpoint */
  hiddenOn?:   "sm" | "md" | "lg" | "xl" | "xxl";
  /** Show the element only at and above this breakpoint (hidden below) */
  showFrom?:   "sm" | "md" | "lg" | "xl" | "xxl";
  /** Dark-mode only visibility */
  darkHidden?: boolean;  // → dark:hidden
  darkBlock?:  boolean;  // → dark:block

  // ── Overflow ───────────────────────────────────────────────────
  overflow?:   OverflowValue;
  overflowX?:  OverflowValue;
  overflowY?:  OverflowValue;
  scrollable?: boolean; // → overflow-y-auto scrollbar-thin

  // ── Object / image ─────────────────────────────────────────────
  objectFit?: ObjectFit;

  // ── Misc layout ────────────────────────────────────────────────
  cursor?:      CursorValue;
  pointerEvents?: "none" | "auto";
  userSelect?:  "none" | "text" | "all" | "auto";
  truncate?:    boolean; // → truncate
  lineClamp?:   1 | 2 | 3 | 4 | 5 | 6 | "none";
  whitespace?:  "normal" | "nowrap" | "pre" | "pre-line" | "pre-wrap" | "break-spaces";
  wordBreak?:   "normal" | "words" | "all" | "keep";

  // ── Transforms ────────────────────────────────────────────────
  rotate?:      RotateValue;
  scale?:       ScaleValue;
  translateX?:  TranslateValue;
  translateY?:  TranslateValue;

  // ── Responsive Transforms ─────────────────────────────────────
  smRotate?: RotateValue; mdRotate?: RotateValue; lgRotate?: RotateValue; xlRotate?: RotateValue;
  smScale?: ScaleValue; mdScale?: ScaleValue; lgScale?: ScaleValue; xlScale?: ScaleValue;
  smTranslateX?: TranslateValue; mdTranslateX?: TranslateValue; lgTranslateX?: TranslateValue; xlTranslateX?: TranslateValue;
  smTranslateY?: TranslateValue; mdTranslateY?: TranslateValue; lgTranslateY?: TranslateValue; xlTranslateY?: TranslateValue;

  // ── Visibility ─────────────────────────────────────────────────
  visible?:    boolean;
  invisible?:  boolean;
  sr?:         boolean; // → sr-only (screen-reader only)
  noScrollbar?: boolean; // → no-scrollbar

  // ── React / pass-through ───────────────────────────────────────
  style?: React.CSSProperties;
  [key: string]: any;
}

// ─────────────────────────────────────────────────────────────────────────────
// TypographyProps — text styling without className
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Text/typography props for atoms like Text, Heading, Label.
 * Can be composed with LayoutProps.
 */
export interface TypographyProps {
  // ── Size — base + responsive ───────────────────────────────────
  size?:    FontSize;
  smSize?:  FontSize;
  mdSize?:  FontSize;
  lgSize?:  FontSize;
  xlSize?:  FontSize;

  // ── Weight ─────────────────────────────────────────────────────
  weight?:  FontWeight;
  smWeight?: FontWeight;
  lgWeight?: FontWeight;

  // ── Color ──────────────────────────────────────────────────────
  color?:      SemanticTextColor;
  /** Raw Tailwind text color for when semantic tokens aren't enough */
  textColor?:  TextColor;
  /** Dark-mode text color override */
  darkColor?:  TextColor;

  // ── Alignment — responsive ────────────────────────────────────────────
  textAlign?:    TextAlign;
  smTextAlign?:  TextAlign;
  mdTextAlign?:  TextAlign;
  lgTextAlign?:  TextAlign;
  xlTextAlign?:  TextAlign;

  // ── Decoration & transform ─────────────────────────────────────
  transform?:   TextTransform;
  decoration?:  TextDecoration;
  tracking?:    LetterSpacing;
  leading?:     LineHeight;

  // ── Misc ───────────────────────────────────────────────────────
  truncate?:   boolean;
  lineClamp?:  1 | 2 | 3 | 4 | 5 | 6 | "none";
  italic?:     boolean;
  noWrap?:     boolean; // → whitespace-nowrap
  mono?:       boolean; // → font-mono
}

// ─────────────────────────────────────────────────────────────────────────────
// VisualProps — appearance / theming for surfaces and containers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Visual appearance props for Surface and any component that has
 * borders, backgrounds, rounded corners, shadows, or transitions.
 */
export interface VisualProps {
  // ── Background ─────────────────────────────────────────────────
  bg?:     BackgroundColor;
  darkBg?: BackgroundColor;

  // ── Text color (semantic — forwarded to getVisualClasses) ──────
  color?:  SemanticTextColor;

  // ── Borders ────────────────────────────────────────────────────
  border?:         boolean | BorderColor;
  borderTop?:      boolean | BorderColor;
  borderBottom?:   boolean | BorderColor;
  borderLeft?:     boolean | BorderColor;
  borderRight?:    boolean | BorderColor;
  borderColor?:    BorderColor;
  darkBorder?:     BorderColor;
  darkBorderColor?: BorderColor;

  /** Responsive border removal */
  lgBorderTop?:    boolean | 0;
  lgBorderBottom?: boolean | 0;
  lgBorderRight?:  boolean | 0;
  lgBorderLeft?:   boolean | 0;

  // ── Border width ───────────────────────────────────────────────
  borderWidth?: 0 | 2 | 4 | 8; // defaults to 1 (standard Tailwind border)

  // ── Border radius ──────────────────────────────────────────────
  rounded?:    BorderRadius;
  roundedT?:   BorderRadius; // rounded-t-*
  roundedB?:   BorderRadius; // rounded-b-*
  roundedL?:   BorderRadius; // rounded-l-*
  roundedR?:   BorderRadius; // rounded-r-*
  roundedTL?:  BorderRadius; // rounded-tl-*
  roundedTR?:  BorderRadius; // rounded-tr-*
  roundedBL?:  BorderRadius; // rounded-bl-*
  roundedBR?:  BorderRadius; // rounded-br-*
  smRounded?:  BorderRadius;
  lgRounded?:  BorderRadius;

  // ── Shadow ─────────────────────────────────────────────────────
  shadow?: BoxShadow;

  // ── Ring (focus outline) ───────────────────────────────────────
  ring?:       RingWidth | boolean;
  ringColor?:  RingColor;
  focusRing?:  RingWidth | boolean;
  focusRingColor?: RingColor;

  // ── Outline ────────────────────────────────────────────────────
  outline?:    OutlineStyle;
  focusOutline?: OutlineStyle;

  // ── Opacity ────────────────────────────────────────────────────
  opacity?:     0 | 5 | 10 | 20 | 25 | 30 | 40 | 50 | 60 | 70 | 75 | 80 | 90 | 95 | 100;
  hoverOpacity?: 0 | 50 | 75 | 90 | 100;

  // ── Backdrop ───────────────────────────────────────────────────
  backdropBlur?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

  // ── Transition / animation ─────────────────────────────────────
  transition?:  boolean | TransitionProperty;
  duration?:    TransitionDuration;
  easing?:      TransitionEasing;
  animation?:   AnimationValue;

  // ── Divide (between children) ──────────────────────────────────
  divideY?: 0 | 1 | 2 | 4 | 8;
  divideX?: 0 | 1 | 2 | 4 | 8;
  divideColor?: "gray-100" | "gray-200" | "gray-700" | "gray-800";

  // ── Fill / stroke (SVG) ────────────────────────────────────────
  fill?:    "current" | "none" | "white" | "gray-400";
  stroke?:  "current" | "none" | "white";
}

// ─────────────────────────────────────────────────────────────────────────────
// InteractiveProps — hover / focus / active state classes
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Props for interactive state styling (hover, focus, active, disabled).
 * Compose with VisualProps on clickable atoms.
 */
export interface InteractiveProps {
  // ── Hover ──────────────────────────────────────────────────────
  hoverBg?:     BackgroundColor;
  hoverColor?:  TextColor;
  hoverBorder?: BorderColor;
  hoverShadow?: BoxShadow;
  hoverScale?:  ScaleValue;
  hoverUnderline?: boolean;

  darkHoverBg?:    BackgroundColor;
  darkHoverColor?: TextColor;

  // ── Focus ──────────────────────────────────────────────────────
  focusBg?:     BackgroundColor;
  focusColor?:  TextColor;
  focusBorderColor?: BorderColor;

  // ── Active ─────────────────────────────────────────────────────
  activeBg?:    BackgroundColor;
  activeScale?: ScaleValue;

  // ── Disabled ───────────────────────────────────────────────────
  disabledOpacity?: 30 | 40 | 50 | 60 | 70;
  disabledCursor?:  "not-allowed" | "default";
  disabled?:        boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// FlexProps / GridProps — component-specific layout props
// ─────────────────────────────────────────────────────────────────────────────

/** Extra props specific to the Flex atom (on top of LayoutProps) */
export interface FlexComponentProps {
  direction?:    FlexDirection;
  smDirection?:  FlexDirection;
  mdDirection?:  FlexDirection;
  lgDirection?:  FlexDirection;
  xlDirection?:  FlexDirection;

  wrap?:      boolean | FlexWrap;

  inline?:    boolean; // → inline-flex instead of flex
  fullWidth?: boolean; // → w-full shorthand
  center?:    boolean; // → items-center justify-center shorthand
}

/** Extra props specific to the Grid atom */
export interface GridComponentProps {
  cols?:     GridCols;
  smCols?:   GridCols;
  mdCols?:   GridCols;
  lgCols?:   GridCols;
  xlCols?:   GridCols;

  rows?:     1 | 2 | 3 | 4 | 5 | 6 | "none";
  autoFlow?: "row" | "col" | "row-dense" | "col-dense";
  inline?:   boolean; // → inline-grid
}

// ─────────────────────────────────────────────────────────────────────────────
// Composed prop sets
// ─────────────────────────────────────────────────────────────────────────────

/** Full prop set for Box — layout + visual */
export type BoxProps = LayoutProps & VisualProps & {
  id?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  children?: React.ReactNode;
  className?: string;
};

/** Full prop set for Flex — layout + visual + flex-specific */
export type FlexProps = BoxProps & FlexComponentProps;

/** Full prop set for Grid — layout + visual + grid-specific */
export type GridProps = BoxProps & GridComponentProps;

/** Full prop set for Stack — vertical flex shorthand */
export type StackProps = BoxProps & {
  spacing?:    SpacingScale;
  smSpacing?:  SpacingScale;
  lgSpacing?:  SpacingScale;
  divider?:    boolean;   // adds a divider line between children
  inline?:     boolean;
  horizontal?: boolean;   // shorthand for direction="row"
};

/** Full prop set for Surface — layout + visual + semantic bg/border */
export type SurfaceProps = BoxProps & {
  variant?: "card" | "modal" | "panel" | "inset" | "glass";
};
