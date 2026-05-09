export interface PublishStudyPlanFormProps {
  onSubmit: (values: { publishYear: string }) => void;
  onCancel?: () => void;
  currentPlanName: string;
  years: number[];
  isPublished: boolean;
  initialValues?: {
    publishYear?: string;
  };
}