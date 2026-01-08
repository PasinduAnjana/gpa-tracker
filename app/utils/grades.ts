export type Grade = "A+" | "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D+" | "D" | "E" | "F";

export const GRADE_POINTS: Record<Grade, number> = {
  "A+": 4.00,
  "A": 4.00,
  "A-": 3.70,
  "B+": 3.30,
  "B": 3.00,
  "B-": 2.70,
  "C+": 2.30,
  "C": 2.00,
  "C-": 1.70,
  "D+": 1.30,
  "D": 1.00,
  "E": 0.00,
  "F": 0.00,
};

export const GRADES: Grade[] = Object.keys(GRADE_POINTS) as Grade[];

export interface Course {
  id: string;
  name: string;
  grade: Grade;
  credits: number;
}

export interface PastSemester {
  id: string;
  gpa: number;
  credits: number;
}
