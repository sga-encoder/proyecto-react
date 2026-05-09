export interface PublishStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (publishYear: string) => void | Promise<void>;
  careerId: string;
  currentPlanName: string;
  years?: number[];
  selectedYear?: number | null;
  isPublished?: boolean;
  selectedVersion?: { major: number; minor: number } | null;
}

export interface RenameStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (newName: string) => void | Promise<void>;
  careerId: string;
  currentPlanName: string;
}

export interface CreateNewStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string, year: string | number) => void;
}

export interface CreateUpdateStudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  data?: any;
  subjects?: any[]; 
  selectedSubject?: any; 
  planName?: string; 
  year?: number; 
  careerId?: string; 
  isPublished?: boolean; 
  className?: string;
  onFormSubmit?: (values: any) => void;
}
