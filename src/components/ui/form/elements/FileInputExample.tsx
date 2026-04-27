import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function FileInputExample() {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("Selected file:", file.name);
    }
  };

  return (
    <ComponentCard title="File Input">
      <div>
        <SelectTypeInputs 
          type="file" 
          label="Upload file" 
          onChange={handleFileChange} 
          className="custom-class" 
        />
      </div>
    </ComponentCard>
  );
}
