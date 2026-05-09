import React from "react";
import { DividerProps } from "../../../models/Components/ui/layout/Divider";

/**
 * Divider: Componente para separadores visuales (líneas).
 */
export const Divider: React.FC<DividerProps> = ({
  orientation = "horizontal",
  h,
  hiddenOnMobile = false,
}) => {
  const classes = ["bg-gray-200 dark:bg-gray-700"];

  if (orientation === "horizontal") {
    classes.push("w-full h-px");
  } else {
    classes.push("w-px");
    if (h) {
      if (h === "full") classes.push("h-full");
      else classes.push(`h-${h}`);
    }
  }

  if (hiddenOnMobile) {
    classes.push("hidden lg:block");
  }

  return <div className={classes.join(" ")} />;
};

export default Divider;
