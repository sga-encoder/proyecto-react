import { Student, RegisterStudent } from "../../models/Pages/Management/Users/Student";
import { BaseUserService } from "./baseUserService";

class StudentService extends BaseUserService<Student, RegisterStudent> {
    constructor() {
        super("/api/users/");
    }

    async get(): Promise<Student[]> {
        const users = await super.get();
        return users.filter((user) => user.role === "STUDENT");
    }
}

export const studentService = new StudentService();
