/**
 * DetailResults.ts
 * 
 * Interfaces para los resultados enriquecidos de las páginas de detalle.
 * Son tipos compuestos (relaciones resueltas) que no existen en los modelos base.
 */

import { Career } from "../Academic/Career";
import { Semester } from "../Academic/Semester";
import { Group } from "../Academic/Group";
import { Subject } from "../Academic/Subject";
import { RegistrationStudent } from "../Management/RegistrationStudent";
import { Teacher } from "../Management/Users/Teacher";
import { User } from "../Management/Users/User";
import { Evaluation } from "../Evaluation/Evaluation";
import { Criterion } from "../Rubric/Criterion";

// ── Reutilizable ──────────────────────────────────────────────────────────────

export interface PersonSummary {
  id: string;
  full_name: string;
  code: string;
  email: string;
}

// ── Por entidad ───────────────────────────────────────────────────────────────

export interface StudentDetailResult {
  user: User & { profile: any };  // profile added at runtime by API
  registrations: {
    id: string;
    career: Pick<Career, "id" | "name" | "code"> | null;
    academic_status: RegistrationStudent["academic_status"];
    admission_period: string;
  }[];
  enrollments: {
    enrollment_id: string;
    group_id: string;
    group_code: string;
    subject_name: string;
    subject_code: string;
    credits: number;
  }[];
  total_credits: number;
}

export interface TeacherDetailResult {
  user: Teacher; // Teacher already has profile typed in the model
  groups: {
    id: string;
    group_code: string;
    capacity: number;
    subject_name: string;
    semester_name: string;
    enrolled_count: number;
  }[];
}

export interface CareerDetailResult {
  career: Career;
  registered_students: {
    id: string;
    full_name: string;
    academic_status: string;
    admission_period: string;
  }[];
}

export interface SemesterDetailResult {
  semester: Semester;
  groups: {
    id: string;
    group_code: string;
    subject_name: string;
    teacher_name: string;
    capacity: number;
    enrolled_count: number;
  }[];
}

export interface SubjectDetailResult {
  subject: Subject;
  groups: {
    id: string;
    group_code: string;
    semester_name: string;
    teacher_name: string;
    capacity: number;
  }[];
}

export interface GroupDetailResult {
  group: Group;
  subject: Pick<Subject, "id" | "name" | "code" | "credits"> | null;
  semester: Pick<Semester, "id" | "name"> | null;
  teacher: { id: string; full_name: string; email: string } | null;
  enrolled_students: {
    enrollment_id: string;
    student_id: string;
    full_name: string;
    code: string;
  }[];
}

export interface EvaluationDetailResult {
  evaluation: Evaluation;
  rubric: { id: string; title: string; description: string } | null;
  criteria: Pick<Criterion, "id" | "name" | "description" | "weight">[];
  group: Pick<Group, "id" | "group_code"> | null;
  subject: Pick<Subject, "id" | "name" | "code"> | null;
  semester: Pick<Semester, "id" | "name"> | null;
}

export interface RegistrationDetailResult {
  registration: RegistrationStudent;
  student: PersonSummary | null;
  career: Pick<Career, "id" | "name" | "code"> | null;
}
