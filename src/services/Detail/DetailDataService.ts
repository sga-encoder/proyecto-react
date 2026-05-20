/**
 * DetailDataService
 * 
 * Servicio centralizado para obtener datos enriquecidos para las páginas de detalle.
 * Sigue el mismo patrón que studentService.getAllWithAllData().
 * Las interfaces viven en models/Pages/Detail/DetailResults.ts
 */

import {
  StudentDetailResult,
  TeacherDetailResult,
  CareerDetailResult,
  SemesterDetailResult,
  SubjectDetailResult,
  GroupDetailResult,
  EvaluationDetailResult,
  RegistrationDetailResult,
} from "../../models/Pages/Detail/DetailResults";

import { Career } from "../../models/Pages/Academic/Career";
import { Semester } from "../../models/Pages/Academic/Semester";
import { Group } from "../../models/Pages/Academic/Group";
import { Subject } from "../../models/Pages/Academic/Subject";
import { RegistrationStudent } from "../../models/Pages/Management/RegistrationStudent";
import { Teacher } from "../../models/Pages/Management/Users/Teacher";
import { User } from "../../models/Pages/Management/Users/User";
import { Criterion } from "../../models/Pages/Rubric/Criterion";

import { careerService } from "../Academic/CareerService";
import { semesterService } from "../Academic/SemesterService";
import { groupService } from "../Academic/GroupService";
import { subjectService } from "../Academic/SubjectService";
import { registrationStudentService } from "../Management/RegistrationStudentService";
import { enrollmentsService } from "../Management/EnrollmentsService";
import { teacherService } from "../Management/Users/teacherService";
import { evaluationService } from "../Evaluation/EvaluationService";
import { criterionService } from "../Rubric/CriterionService";
import { rubricService } from "../Rubric/RubricService";
import { userService } from "../Management/Users/userService";

class DetailDataService {

  async getStudentDetail(userId: string): Promise<StudentDetailResult | null> {
    try {
      const user = await userService.getById(userId) as (User & { profile: any }) | null;
      if (!user) return null;

      let registrations: any[] = [];
      let enrollments: any[] = [];
      let total_credits = 0;

      if (user.profile) {
        const profileId = user.profile.id;
        const [registrationData, enrollmentData, allCareers] = await Promise.all([
          registrationStudentService.searchByStudentId(profileId).catch(() => []),
          enrollmentsService.searchByStudentId(profileId).catch(() => []),
          careerService.get().catch(() => [] as Career[]),
        ]);

        const careerMap = new Map((allCareers as Career[]).map(c => [c.id, c]));
        const regs = Array.isArray(registrationData) ? registrationData : [registrationData];

        registrations = regs.filter(Boolean).map((reg: RegistrationStudent) => {
          const c = reg.career_id ? careerMap.get(reg.career_id) : undefined;
          return {
            id: reg.id,
            career: c ? { id: c.id, name: c.name, code: c.code } : null,
            academic_status: reg.academic_status,
            admission_period: reg.admission_period,
          };
        });

        if (Array.isArray(enrollmentData) && enrollmentData.length > 0) {
          const enriched = await Promise.all(
            enrollmentData.map(async (e) => {
              try {
                const grp = await groupService.getById(e.group_id);
                if (!grp) return null;
                const subj = await subjectService.getById(grp.subject_id).catch(() => null);
                return {
                  enrollment_id: e.id,
                  group_id: e.group_id,
                  group_code: grp.group_code,
                  subject_name: subj?.name ?? "—",
                  subject_code: subj?.code ?? "—",
                  credits: subj?.credits ?? 0,
                };
              } catch { return null; }
            })
          );
          enrollments = enriched.filter((x): x is NonNullable<typeof x> => x !== null);
          total_credits = enrollments.reduce((acc, e) => acc + e.credits, 0);
        }
      }

      return { user: user as StudentDetailResult["user"], registrations, enrollments, total_credits };
    } catch (err) {
      console.error("[DetailDataService] getStudentDetail:", err);
      return null;
    }
  }

  async getTeacherDetail(userId: string): Promise<TeacherDetailResult | null> {
    try {
      const [user, allGroups, allSubjects, allSemesters, allEnrollments] = await Promise.all([
        userService.getById(userId) as Promise<(User & { profile: any }) | null>,
        groupService.get().catch(() => [] as Group[]),
        subjectService.get().catch(() => [] as Subject[]),
        semesterService.get().catch(() => [] as Semester[]),
        enrollmentsService.get().catch(() => []),
      ]);
      if (!user) return null;

      let groups: any[] = [];

      if (user.profile) {
        const profileId = user.profile.id;
        const subjectMap = new Map((allSubjects as Subject[]).map(s => [s.id, s]));
        const semesterMap = new Map((allSemesters as Semester[]).map(s => [s.id, s]));

        groups = (allGroups as Group[])
          .filter(g => g.teacher_id === profileId || g.teacher_id === userId)
          .map(g => ({
            id: g.id,
            group_code: g.group_code,
            capacity: g.capacity,
            subject_name: subjectMap.get(g.subject_id)?.name ?? "—",
            semester_name: semesterMap.get(g.semester_id)?.name ?? "—",
            enrolled_count: (allEnrollments as any[]).filter(e => e.group_id === g.id).length,
          }));
      }

      return { user: user as TeacherDetailResult["user"], groups };
    } catch (err) {
      console.error("[DetailDataService] getTeacherDetail:", err);
      return null;
    }
  }

  async getCareerDetail(careerId: string): Promise<CareerDetailResult | null> {
    try {
      const [career, allRegistrations, allUsers] = await Promise.all([
        careerService.getById(careerId),
        registrationStudentService.get().catch(() => [] as RegistrationStudent[]),
        userService.get().catch(() => [] as User[]),
      ]);
      if (!career) return null;

      const userMap = new Map((allUsers as (User & { profile: any })[]).map(u => [u.profile?.id, u]));

      const registered_students = (allRegistrations as RegistrationStudent[])
        .filter(r => r.career_id === careerId)
        .map(r => {
          const u = userMap.get(r.student_id) as (User & { profile: any }) | undefined;
          return {
            id: r.id,
            full_name: u?.profile ? `${u.profile.first_name} ${u.profile.last_name}` : r.student_id,
            academic_status: r.academic_status,
            admission_period: r.admission_period,
          };
        });

      return { career, registered_students };
    } catch (err) {
      console.error("[DetailDataService] getCareerDetail:", err);
      return null;
    }
  }

  async getSemesterDetail(semesterId: string): Promise<SemesterDetailResult | null> {
    try {
      const [semester, allGroups, allSubjects, allTeachers, allEnrollments] = await Promise.all([
        semesterService.getById(semesterId),
        groupService.get().catch(() => [] as Group[]),
        subjectService.get().catch(() => [] as Subject[]),
        teacherService.get().catch(() => [] as Teacher[]),
        enrollmentsService.get().catch(() => []),
      ]);
      if (!semester) return null;

      const subjectMap = new Map((allSubjects as Subject[]).map(s => [s.id, s]));
      const teacherMap = new Map((allTeachers as (Teacher & { profile: any })[]).map(t => [t.profile?.id, t]));

      const groups = (allGroups as Group[])
        .filter(g => g.semester_id === semesterId)
        .map(g => {
          const teacher = teacherMap.get(g.teacher_id) as (Teacher & { profile: any }) | undefined;
          return {
            id: g.id,
            group_code: g.group_code,
            subject_name: subjectMap.get(g.subject_id)?.name ?? "—",
            teacher_name: teacher?.profile
              ? `${teacher.profile.first_name} ${teacher.profile.last_name}`
              : "Sin asignar",
            capacity: g.capacity,
            enrolled_count: (allEnrollments as any[]).filter(e => e.group_id === g.id).length,
          };
        });

      return { semester, groups };
    } catch (err) {
      console.error("[DetailDataService] getSemesterDetail:", err);
      return null;
    }
  }

  async getSubjectDetail(subjectId: string): Promise<SubjectDetailResult | null> {
    try {
      const [subject, allGroups, allSemesters, allTeachers] = await Promise.all([
        subjectService.getById(subjectId),
        groupService.get().catch(() => [] as Group[]),
        semesterService.get().catch(() => [] as Semester[]),
        teacherService.get().catch(() => [] as Teacher[]),
      ]);
      if (!subject) return null;

      const semesterMap = new Map((allSemesters as Semester[]).map(s => [s.id, s]));
      const teacherMap = new Map((allTeachers as (Teacher & { profile: any })[]).map(t => [t.profile?.id, t]));

      const groups = (allGroups as Group[])
        .filter(g => g.subject_id === subjectId)
        .map(g => {
          const teacher = teacherMap.get(g.teacher_id) as (Teacher & { profile: any }) | undefined;
          return {
            id: g.id,
            group_code: g.group_code,
            semester_name: semesterMap.get(g.semester_id)?.name ?? "—",
            teacher_name: teacher?.profile
              ? `${teacher.profile.first_name} ${teacher.profile.last_name}`
              : "Sin asignar",
            capacity: g.capacity,
          };
        });

      return { subject, groups };
    } catch (err) {
      console.error("[DetailDataService] getSubjectDetail:", err);
      return null;
    }
  }

  async getGroupDetail(groupId: string): Promise<GroupDetailResult | null> {
    try {
      const [group, allTeachers, allEnrollments, allUsers] = await Promise.all([
        groupService.getById(groupId),
        teacherService.get().catch(() => [] as Teacher[]),
        enrollmentsService.get().catch(() => []),
        userService.get().catch(() => [] as User[]),
      ]);
      if (!group) return null;

      const [subject, semester] = await Promise.all([
        subjectService.getById(group.subject_id).catch(() => null),
        semesterService.getById(group.semester_id).catch(() => null),
      ]);

      const teacherMap = new Map((allTeachers as (Teacher & { profile: any })[]).map(t => [t.profile?.id, t]));
      const userMap = new Map((allUsers as (User & { profile: any })[]).map(u => [u.profile?.id, u]));
      const teacher = teacherMap.get(group.teacher_id) as (Teacher & { profile: any }) | undefined;

      const enrolled_students = (allEnrollments as any[])
        .filter(e => e.group_id === groupId)
        .map(e => {
          const u = userMap.get(e.student_id) as (User & { profile: any }) | undefined;
          return {
            enrollment_id: e.id,
            student_id: e.student_id,
            full_name: u?.profile ? `${u.profile.first_name} ${u.profile.last_name}` : e.student_id,
            code: u?.code ?? "—",
          };
        });

      return {
        group,
        subject: subject ? { id: subject.id, name: subject.name, code: subject.code, credits: subject.credits } : null,
        semester: semester ? { id: semester.id, name: semester.name } : null,
        teacher: teacher?.profile
          ? { id: teacher.id, full_name: `${teacher.profile.first_name} ${teacher.profile.last_name}`, email: teacher.email }
          : null,
        enrolled_students,
      };
    } catch (err) {
      console.error("[DetailDataService] getGroupDetail:", err);
      return null;
    }
  }

  async getEvaluationDetail(evaluationId: string): Promise<EvaluationDetailResult | null> {
    try {
      const evaluation = await evaluationService.getById(evaluationId);
      if (!evaluation) return null;

      const [allRubrics, allCriteria, group] = await Promise.all([
        rubricService.get().catch(() => []),
        criterionService.get().catch(() => [] as Criterion[]),
        evaluation.group_id ? groupService.getById(evaluation.group_id).catch(() => null) : Promise.resolve(null),
      ]);

      const rubricRaw = (allRubrics as any[]).find(r => r.id === evaluation.rubric_id) ?? null;
      const rubric = rubricRaw
        ? { id: rubricRaw.id, title: rubricRaw.cleanTitle ?? rubricRaw.title, description: rubricRaw.description ?? "" }
        : null;

      const criteria = (allCriteria as Criterion[])
        .filter(c => String(c.rubric_id) === String(evaluation.rubric_id))
        .map(c => ({ id: c.id, name: c.name, description: c.description ?? "", weight: c.weight ?? 0 }));

      let subject: EvaluationDetailResult["subject"] = null;
      let semester: EvaluationDetailResult["semester"] = null;

      if (group) {
        const [subj, sem] = await Promise.all([
          subjectService.getById(group.subject_id).catch(() => null),
          semesterService.getById(group.semester_id).catch(() => null),
        ]);
        if (subj) subject = { id: subj.id, name: subj.name, code: subj.code };
        if (sem) semester = { id: sem.id, name: sem.name };
      }

      return {
        evaluation,
        rubric,
        criteria,
        group: group ? { id: group.id, group_code: group.group_code } : null,
        subject,
        semester,
      };
    } catch (err) {
      console.error("[DetailDataService] getEvaluationDetail:", err);
      return null;
    }
  }

  async getRegistrationDetail(registrationId: string): Promise<RegistrationDetailResult | null> {
    try {
      const registration = await registrationStudentService.getById(registrationId);
      if (!registration) return null;

      const [allUsers, career] = await Promise.all([
        userService.get().catch(() => [] as User[]),
        registration.career_id
          ? careerService.getById(registration.career_id).catch(() => null)
          : Promise.resolve(null),
      ]);

      const u = (allUsers as (User & { profile: any })[]).find(u => u.profile?.id === registration.student_id);

      return {
        registration,
        student: u?.profile
          ? { id: u.id, full_name: `${u.profile.first_name} ${u.profile.last_name}`, code: u.code, email: u.email }
          : null,
        career: career ? { id: career.id, name: career.name, code: career.code } : null,
      };
    } catch (err) {
      console.error("[DetailDataService] getRegistrationDetail:", err);
      return null;
    }
  }
}

export const detailDataService = new DetailDataService();
