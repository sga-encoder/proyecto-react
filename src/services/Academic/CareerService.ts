import { BaseService } from "../BaseService";
import { Career } from "../../models/Academic/Career";

class CareerService extends BaseService<Career> {
    constructor() {
        super("/api/academic/careers");
    }
}

export const careerService = new CareerService();
