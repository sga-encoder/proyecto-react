import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function ToggleSwitch() {
  const handleSwitchChange = (checked: boolean) => {
    console.log("Switch is now:", checked ? "ON" : "OFF");
  };
  
  return (
    <ComponentCard title="Toggle switch input">
      <div className="flex gap-4">
        <SelectTypeInputs
          type="switch"
          label="Default"
          defaultChecked={false}
          onChange={handleSwitchChange}
        />
        <SelectTypeInputs
          type="switch"
          label="Checked"
          defaultChecked={true}
          onChange={handleSwitchChange}
        />
        <SelectTypeInputs 
          type="switch" 
          label="Disabled" 
          disabled={true} 
        />
      </div>{" "}
      <div className="flex gap-4">
        <SelectTypeInputs
          type="switch"
          label="Default"
          defaultChecked={true}
          onChange={handleSwitchChange}
          color="gray"
        />
        <SelectTypeInputs
          type="switch"
          label="Checked"
          defaultChecked={true}
          onChange={handleSwitchChange}
          color="gray"
        />
        <SelectTypeInputs 
          type="switch" 
          label="Disabled" 
          disabled={true} 
          color="gray" 
        />
      </div>
    </ComponentCard>
  );
}
