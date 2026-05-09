import { BaseService } from "../BaseService";
import { Semester } from "../../models/Pages/Academic/Semester";

class SemesterService extends BaseService<Semester, Semester> {
    constructor() {
        super("/api/academic/semesters");
    }
}

export const semesterService = new SemesterService();