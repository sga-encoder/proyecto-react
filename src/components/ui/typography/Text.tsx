import React from "react";
import { TextProps } from "../../../models/Components/ui/typography/Text";
import { getLayoutClasses, getTypographyClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Text: Base component for paragraphs and general text.
 * Leverages the UI system's TypographyProps and LayoutProps.
 */
export const Text: React.FC<TextProps> = (props) => {
  const {
    variant = "body",
    children,
    id,
    className,
    style,
    as: Component = "p",
    ...rest
  } = props;

  // Variant default styles (can be overridden by specific props)
  const variantClasses: string[] = [];
  if (variant === "body") {
    variantClasses.push("text-theme-sm text-gray-500 dark:text-gray-400");
  } else if (variant === "strong") {
    variantClasses.push("text-theme-sm font-medium text-gray-800 dark:text-white/90");
  } else if (variant === "muted") {
    variantClasses.push("text-theme-sm text-gray-500 dark:text-gray-400");
  } else if (variant === "small") {
    variantClasses.push("text-theme-xs text-gray-500 dark:text-gray-400");
  }

  const finalClasses = cn(
    variantClasses,
    getTypographyClasses(props),
    getLayoutClasses(props),
    className
  );

  return (
    <Component
      id={id}
      style={style}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Component>
  );
};

export default Text;
