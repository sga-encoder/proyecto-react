import { useState } from "react";
import ComponentCard from "../../../common/ComponentCard";
import SelectTypeInputs from "../../../form/composite/SelectTypeInputs";

export default function TextAreaInput() {
  const [message, setMessage] = useState("");
  const [messageTwo, setMessageTwo] = useState("");
  
  return (
    <ComponentCard title="Textarea input field">
      <div className="space-y-6">
        {/* Default TextArea */}
        <div>
          <SelectTypeInputs
            type="textarea"
            label="Description"
            value={message}
            onChange={(value) => setMessage(value)}
            rows={6}
          />
        </div>

        {/* Disabled TextArea */}
        <div>
          <SelectTypeInputs
            type="textarea"
            label="Description"
            rows={6}
            disabled
          />
        </div>

        {/* Error TextArea */}
        <div>
          <SelectTypeInputs
            type="textarea"
            label="Description"
            rows={6}
            value={messageTwo}
            error
            onChange={(value) => setMessageTwo(value)}
            hint="Please enter a valid message."
          />
        </div>
      </div>
    </ComponentCard>
  );
}
