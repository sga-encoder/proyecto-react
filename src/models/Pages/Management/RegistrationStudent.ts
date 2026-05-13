
export interface RegistrationStudent {
  academic_status: "ACTIVE" | "INACTIVE" | "GRADUATED";
  admission_period: string;
  career_id: string;
  created_at: string;
  id: string;
  is_active: boolean;
  student_id: string;
  updated_at: string;
}
