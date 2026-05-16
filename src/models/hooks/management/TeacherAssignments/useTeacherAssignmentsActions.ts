import { Group } from "../../../Pages/Academic/Group";
import { TeacherAssignmentsState, TeacherAssignmentsAction } from "../../../../Reducer/Management/teacherAssignmentsReducer";
import React from "react";

export interface UseTeacherAssignmentsActionsProps {
    state: TeacherAssignmentsState;
    dispatch: React.Dispatch<TeacherAssignmentsAction>;
    selectors: {
        availableGroups: Group[];
        ghostTeacherId: string | null;
    };
}
