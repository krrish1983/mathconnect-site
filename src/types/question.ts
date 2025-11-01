export type ExamType = 'JEE_MAIN' | 'JEE_ADVANCED' | 'OLYMPIAD';
export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type QuestionType = 'SCQ' | 'MCQ' | 'INTEGER' | 'PARAGRAPH' | 'MATRIX';

export interface QuestionOption {
  id: string; // e.g. 'A','B','C','D'
  text: string;
}

export interface QuestionRecord {
  id?: string;
  stem: string;
  passage?: string | null; // for PARAGRAPH
  type: QuestionType;
  options?: QuestionOption[]; // for SCQ/MCQ/MATRIX
  correct?: any; // flexible JSON, varies by type
  solution?: string | null;
  chapter?: string | null;
  exam?: ExamType | null;
  difficulty?: Difficulty | null;
  tags?: string[] | null;
  source_pdf_path?: string | null;
  source_image_path?: string | null;
}
