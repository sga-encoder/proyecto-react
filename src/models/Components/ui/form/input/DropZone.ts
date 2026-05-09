import { Accept } from "react-dropzone";

export interface DropZoneProps {
  label?: string;
  onDrop?: (acceptedFiles: File[]) => void;
  accept?: Accept;
  className?: string;
  hint?: string;
  error?: boolean;
  disabled?: boolean;
}
