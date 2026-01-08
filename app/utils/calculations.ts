import { SEMESTER_DATA } from "../data/semesters";
import { GRADE_POINTS, Grade } from "./grades";

export interface SemesterStats {
  id: string;
  title: string;
  gpa: number;
  credits: number;
  points: number;
}

export interface CalculationResult {
  semesterResults: Record<string, SemesterStats>;
  cumulative: {
    gpa: number;
    totalCredits: number;
  };
  trendData: Array<{ name: string; gpa: number; cumulative: number }>;
}

export function calculateStats(grades: Record<string, string>): CalculationResult {
  const semesterResults: Record<string, SemesterStats> = {};
  const trendData: Array<{ name: string; gpa: number; cumulative: number }> = [];

  let grandTotalPoints = 0;
  let grandTotalCredits = 0;

  SEMESTER_DATA.forEach((sem) => {
    let semPoints = 0;
    let semCredits = 0;

    sem.subjects.forEach((sub) => {
      if (sub.isNonGpa) return;

      const grade = grades[sub.code];
      if (grade && grade in GRADE_POINTS) {
        const points = GRADE_POINTS[grade as Grade];
        semPoints += points * sub.credits;
        semCredits += sub.credits;
      }
    });

    const gpa = semCredits > 0 ? semPoints / semCredits : 0;
    
    // Update running totals for trend calculation
    // Note: Trend usually shows the Semester GPA for that specific semester,
    // but showing cumulative trend is also useful. Let's send both.
    
    // Only add to grand total if the semester has data (gpa > 0 or credits > 0). 
    // IF we want to show all semesters, we might show 0.
    // Better to only count "attempted" semesters for the cumulative line?
    // For now, simple total.
    
    if (semCredits > 0) {
        grandTotalPoints += semPoints;
        grandTotalCredits += semCredits;
    }

    const currentCumulative = grandTotalCredits > 0 ? grandTotalPoints / grandTotalCredits : 0;

    semesterResults[sem.id] = {
      id: sem.id,
      title: sem.title,
      gpa,
      credits: semCredits,
      points: semPoints,
    };

    trendData.push({
      name: sem.title.replace("Year ", "Y").replace(" - Semester ", "S"), // Shorten for chart X-axis
      gpa: Number(gpa.toFixed(2)),
      cumulative: Number(currentCumulative.toFixed(2))
    });
  });

  return {
    semesterResults,
    cumulative: {
      gpa: grandTotalCredits > 0 ? grandTotalPoints / grandTotalCredits : 0,
      totalCredits: grandTotalCredits,
    },
    trendData
  };
}
