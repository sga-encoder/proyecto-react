import { Student, RegisterStudent, StudentWithAllData } from "../../../models/Pages/Management/Users/Student";
import { BaseUserService } from "./baseUserService";
import { registrationStudentService } from "../RegistrationStudentService";
import { enrollmentsService } from "../EnrollmentsService";
import { groupService } from "../../../services/Academic/GroupService";
import { subjectService } from "../../../services/Academic/SubjectService";
import { careerService } from "../../Academic/CareerService";

class StudentService extends BaseUserService<Student, RegisterStudent> {
    constructor() {
        super("/api/users/");
    }

    async get(): Promise<Student[]> {
        const users = await super.get();
        return users.filter((user) => user.role === "STUDENT");
    }

    async getAllWithAllData(): Promise<StudentWithAllData[]> {
        try {
            const students = await this.get();

            // Cargar todas las carreras una sola vez para hacer lookup en memoria
            const allCareers = await careerService.get();
            const careerMap = new Map(allCareers.map(c => [c.id, c]));

            return await Promise.all(students.map(async (user) => {
                if (!user.profile) return { ...user };

                try {
                    // Cargar registro e inscripciones en paralelo para el estudiante
                    const [registrationData, enrollmentData] = await Promise.all([
                        registrationStudentService.searchByStudentId(user.profile.id),
                        enrollmentsService.searchByStudentId(user.profile.id)
                    ]);

                    let registration: any[] = [];
                    if (Array.isArray(registrationData)) {
                        registration = registrationData
                            .filter(Boolean)
                            .map((reg) => {
                                const { career_id, academic_status, admission_period, id } = reg;
                                const careerData = career_id ? careerMap.get(career_id) : undefined;
                                const career = careerData
                                    ? { id: careerData.id, name: careerData.name, code: careerData.code }
                                    : undefined;
                                return { career, academic_status, admission_period, id };
                            });
                    }

                    let enrollment = undefined;
                    if (enrollmentData && Array.isArray(enrollmentData)) {
                        // Cargar datos de grupo y materia para cada inscripción en paralelo
                        const subjects = (await Promise.all(enrollmentData.map(async (e) => {
                            const groupRes = await groupService.getById(e.group_id);
                            const groupData = Array.isArray(groupRes) ? groupRes[0] : groupRes;
                            if (!groupData) return null;
                            
                            const subjectRes = await subjectService.searchById(groupData.subject_id);
                            const subjectData = Array.isArray(subjectRes) ? subjectRes[0] : subjectRes;
                            if (!subjectData) return null;

                            return {
                                enrollment_id: e.id,
                                group_id: e.group_id,
                                subject_id: groupData.subject_id,
                                name: subjectData.name,
                                code: subjectData.code,
                                credits: subjectData.credits
                            };
                        }))).filter(item => item !== null) as any[];

                        const total_credits = subjects.reduce((acc, curr) => acc + (curr.credits || 0), 0);

                        enrollment = {
                            subjects,
                            total_credits
                        };
                    }

                    return {
                        ...user,
                        registration,
                        enrollment
                    };
                } catch (error) {
                    console.error(`Error loading detailed data for student ${user.id}`, error);
                    return { ...user };
                }
            }));
        } catch (error) {
            this.handleError(error, "Error al obtener estudiantes con datos completos");
        }
    }

    async getAllActive(): Promise<StudentWithAllData[]> {
        try {
            const allStudents = await this.getAllWithAllData();
            const activeStudents = allStudents.filter(student => 
                student.registration?.some(reg => reg.academic_status === "ACTIVE")
            );
            return activeStudents;
        } catch (error) {
            this.handleError(error, "Error al obtener estudiantes activos");
        }
    }

}

export const studentService = new StudentService();
