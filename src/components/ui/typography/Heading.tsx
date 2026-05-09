import React from "react";
import { HeadingProps } from "../../../models/Components/ui/typography/Heading";
import { getLayoutClasses, getTypographyClasses, extractDOMProps, cn } from "../utils/propMapper";

/**
 * Heading: Componente para títulos y encabezados.
 * Refactorizado para usar el sistema atómico Zero ClassName.
 */
export const Heading: React.FC<HeadingProps> = (props) => {
  const {
    level = 1,
    children,
    id,
    className = "",
    style,
    ...rest
  } = props;

  const Tag = `h${level}` as React.ElementType;

  // Inferencia de estilos por defecto si no se proporcionan
  const inferredProps = { ...props };
  if (!props.size) {
    const defaultSizes: Record<number, any> = {
      1: "4xl",
      2: "3xl",
      3: "2xl",
      4: "xl",
      5: "lg",
      6: "md",
    };
    inferredProps.size = defaultSizes[level];
  }
  
  if (!props.weight) inferredProps.weight = "semibold";
  if (!props.color) inferredProps.color = "default";

  const finalClasses = cn(
    getLayoutClasses(inferredProps),
    getTypographyClasses(inferredProps),
    className
  );

  return (
    <Tag 
      id={id} 
      style={style}
      className={finalClasses}
      {...extractDOMProps(rest)}
    >
      {children}
    </Tag>
  );
};

export default Heading;
