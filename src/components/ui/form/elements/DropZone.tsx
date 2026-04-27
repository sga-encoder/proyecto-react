import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

const DropzoneComponent: React.FC = () => {
  const handleDrop = (acceptedFiles: File[]) => {
    console.log("Files dropped:", acceptedFiles);
    // Handle file uploads here
  };

  return (
    <ComponentCard title="Dropzone">
      <SelectTypeInputs
        type="dropzone"
        onDrop={handleDrop}
        accept={{
          "image/png": [],
          "image/jpeg": [],
          "image/webp": [],
          "image/svg+xml": [],
        }}
      />
    </ComponentCard>
  );
};

export default DropzoneComponent;
