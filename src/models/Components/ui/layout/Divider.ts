import React from "react";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  h?: 4 | 6 | 8 | 10 | 12 | 16 | "full";
  hiddenOnMobile?: boolean;
}
