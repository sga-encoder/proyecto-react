import { useState } from "react";
import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function SelectInputs() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];
  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  // Adaptado a la nueva interfaz estandarizada que usa 'label'
  const multiOptions = [
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
    { value: "3", label: "Option 3" },
    { value: "4", label: "Option 4" },
    { value: "5", label: "Option 5" },
  ];
  
  return (
    <ComponentCard title="Select Inputs">
      <div className="space-y-6">
        <div>
          <SelectTypeInputs
            type="select"
            label="Select Input"
            options={options}
            placeholder="Select Option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <SelectTypeInputs
            type="multi-select"
            label="Multiple Select Options"
            options={multiOptions}
            defaultValue={["1", "3"]}
            onChange={(values) => setSelectedValues(values)}
          />
          <p className="sr-only">
            Selected Values: {selectedValues.join(", ")}
          </p>
        </div>
      </div>
    </ComponentCard>
  );
}
