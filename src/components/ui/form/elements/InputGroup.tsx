import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";
import { EnvelopeIcon } from "../../../../icons";

export default function InputGroup() {
  const countries = [
    { code: "US", label: "+1" },
    { code: "GB", label: "+44" },
    { code: "CA", label: "+1" },
    { code: "AU", label: "+61" },
  ];
  
  const handlePhoneNumberChange = (phoneNumber: string) => {
    console.log("Updated phone number:", phoneNumber);
  };
  
  return (
    <ComponentCard title="Input Group">
      <div className="space-y-6">
        <SelectTypeInputs
          type="email"
          label="Email"
          placeholder="info@gmail.com"
          className="pl-[62px]"
          startIcon={
            <div className="flex px-3.5 items-center justify-center h-full border-r border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400">
              <EnvelopeIcon className="size-6" />
            </div>
          }
        />

        <SelectTypeInputs
          type="phone"
          label="Phone"
          selectPosition="start"
          countries={countries}
          placeholder="+1 (555) 000-0000"
          onChange={handlePhoneNumberChange}
        />
        
        <SelectTypeInputs
          type="phone"
          label="Phone"
          selectPosition="end"
          countries={countries}
          placeholder="+1 (555) 000-0000"
          onChange={handlePhoneNumberChange}
        />
      </div>
    </ComponentCard>
  );
}
