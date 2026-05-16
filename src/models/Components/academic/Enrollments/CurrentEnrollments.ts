export interface CurrentEnrollmentsProps {
    data: any[];
    studentName: string;
    onRemove: (enrollmentId: string) => void;
    onSearch: (term: string) => void;
    onClear: () => void;
}
