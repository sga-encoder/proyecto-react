import { BaseService } from "../BaseService";
import { Subject } from "../../models/Pages/Academic/Subject";

class SubjectService extends BaseService<Subject> {
    constructor() {
        super("/api/academic/subjects");
    }
}

export const subjectService = new SubjectService();
