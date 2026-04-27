import { useState } from "react";
import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function CheckboxComponents() {
  const [isChecked, setIsChecked] = useState(false);
  const [isCheckedTwo, setIsCheckedTwo] = useState(true);
  const [isCheckedDisabled, setIsCheckedDisabled] = useState(false);
  
  return (
    <ComponentCard title="Checkbox">
      <div className="flex items-center gap-4">
        <div>
          <SelectTypeInputs
            type="checkbox"
            checked={isChecked}
            onChange={setIsChecked}
            label="Default"
          />
        </div>
        <div>
          <SelectTypeInputs
            type="checkbox"
            checked={isCheckedTwo}
            onChange={setIsCheckedTwo}
            label="Checked"
          />
        </div>
        <div>
          <SelectTypeInputs
            type="checkbox"
            checked={isCheckedDisabled}
            onChange={setIsCheckedDisabled}
            disabled
            label="Disabled"
          />
        </div>
      </div>
    </ComponentCard>
  );
}
