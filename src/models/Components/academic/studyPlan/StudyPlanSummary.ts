export interface StudyPlanSummaryProps {
    careerName: string;
    version: string;
    isPublished: boolean;
    subjectsCount: number;
    totalCredits: number;
    lastUpdated: string | null;
}