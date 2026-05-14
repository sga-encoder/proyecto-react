import { Teacher, RegisterTeacher } from "../../../models/Pages/Management/Users/Teacher";
import { BaseUserService } from "./baseUserService";

class TeacherService extends BaseUserService<Teacher, RegisterTeacher> {
    constructor() {
        super("/api/users/");
    }

    async get(): Promise<Teacher[]> {
        const users = await super.get();
        return users.filter((user) => user.role === "TEACHER");
    }
}

export const teacherService = new TeacherService();
