import { BaseService } from "../BaseService";
import { GradeDetail } from "../../models/Pages/MyCourses/GradeDetail";

class GradeDetailService extends BaseService<GradeDetail> {
    constructor() {
        super("/api/evaluation/grade-details/");
    }
}

export const gradeDetailService = new GradeDetailService();
