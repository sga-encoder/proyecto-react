import React from "react";
import { TypeSwitcherProps } from "../../../models/Components/form/logic/TypeSwitcher";
import Box from "../../ui/layout/Box";
import Label from "../../ui/form/Label";
import Text from "../../ui/typography/Text";
import SegmentedControl from "../../ui/dataEntry/SegmentedControl";

const TypeSwitcher: React.FC<TypeSwitcherProps> = ({
  options,
  value,
  onChange,
  label,
  error,
}) => {
  return (
    <Box w="full">
      {label && <Label>{label}</Label>}
      
      <SegmentedControl 
        options={options} 
        value={value} 
        onChange={onChange} 
      />

      {error && <Box mt={1}><Text variant="small" color="error">{error}</Text></Box>}
    </Box>
  );
};

export default TypeSwitcher;

