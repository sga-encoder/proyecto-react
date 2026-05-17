export interface Rubric {
  created_at?: string;
  description: string;
  id: string;
  is_archived: boolean;
  is_public: boolean;
  title: string;
  updated_at?: string;
  teacherId?: string;    // ID del profesor asociado
}