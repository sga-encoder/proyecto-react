import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function DefaultInputs() {
  const options = [
    { value: "marketing", label: "Marketing" },
    { value: "template", label: "Template" },
    { value: "development", label: "Development" },
  ];
  const handleSelectChange = (value: string) => {
    console.log("Selected value:", value);
  };

  return (
    <ComponentCard title="Default Inputs">
      <div className="space-y-6">
        <div>
          <SelectTypeInputs type="text" id="input" label="Input" />
        </div>
        <div>
          <SelectTypeInputs type="text" id="inputTwo" placeholder="info@gmail.com" label="Input with Placeholder" />
        </div>
        <div>
          <SelectTypeInputs 
            type="select" 
            label="Select Input"
            options={options}
            placeholder="Select an option"
            onChange={handleSelectChange}
            className="dark:bg-dark-900"
          />
        </div>
        <div>
          <SelectTypeInputs type="password" label="Password Input" placeholder="Enter your password" />
        </div>

        <div>
          <SelectTypeInputs
            type="date"
            id="date-picker"
            label="Date Picker Input"
            placeholder="Select a date"
            onChange={(dates, currentDateString) => {
              console.log({ dates, currentDateString });
            }}
          />
        </div>

        <div>
          <SelectTypeInputs
            type="time"
            id="tm"
            name="tm"
            label="Time Picker Input"
            onChange={(e) => console.log(e.target.value)}
          />
        </div>

        <div>
          <SelectTypeInputs type="payment" label="Input with Payment" />
        </div>

      </div>
    </ComponentCard>
  );
}
