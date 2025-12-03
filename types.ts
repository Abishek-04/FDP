export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Example {
  id: string;
  title: string;
  level: Difficulty;
  tags: string[];
  descriptionBullets: string[];
  initialCode: string;
}

export interface TeacherNote {
  tips: string[];
  misconceptions: string[];
  questions: string[];
}

export interface Topic {
  id: string;
  title: string;
  subtitle?: string;
  badges?: string[];
  overview: string;
  keyPoints: string[];
  examples: Example[];
  teacherNotes?: TeacherNote;
}

export interface AppState {
  isDarkMode: boolean;
  isPresentationMode: boolean;
  toggleTheme: () => void;
  togglePresentationMode: () => void;
}