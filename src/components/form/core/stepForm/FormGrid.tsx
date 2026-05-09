import React from "react";
import { FormGridProps } from "../../../../models/Components/form/core/stepForm/FormGrid";
import Grid from "../../../ui/grid/Grid";

export const FormGrid: React.FC<FormGridProps> = ({ children, cols = 2, className = "" }) => {
  return (
    <Grid cols={cols as any} className={className}>
      {children}
    </Grid>
  );
};
