
export interface ExamMarks {
  learning: number | null;
  written: number | null;
}

export interface SubjectMarks {
  id: string;
  name: string;
  exams: {
    monthly1: ExamMarks;
    halfYearly: ExamMarks;
    monthlyAnnual: ExamMarks;
    annual: ExamMarks;
  };
  total: number;
  remarks: string;
}

export interface StudentInfo {
  id: string;
  name: string;
  studentId: string;
  className: string;
  section: string;
  roll: string;
  subjects: SubjectMarks[];
  examTypeLabel: string;
  institutionName: string;
  documentTitle: string;
  signatureLabel1: string;
  signatureLabel2: string;
  signatureLabel3: string;
  signatureLabel4: string;
  selectedFont: string;
  pageOrientation: 'portrait' | 'landscape'; // New field
}

export interface ClassTemplate {
  id: string;
  templateName: string;
  institutionName: string;
  documentTitle: string;
  examTypeLabel: string;
  signatureLabels: string[];
  subjectNames: string[];
  selectedFont: string;
  pageOrientation: 'portrait' | 'landscape'; // New field
}

export interface GradeRule {
  range: string;
  letter: string;
  point: number;
  description: string;
}
