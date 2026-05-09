export interface CreateStudyPlanFormProps {
  onSubmit: (values: { name: string; year: string }) => void;
  onCancel?: () => void;
}