/**
 * EDUCATION — replace the placeholder entry with your real details and
 * remove `placeholder: true`. Add more entries by copying the object.
 */

export type EducationEntry = {
  degree: string;
  institution: string;
  period: string; // e.g. "2022 – 2026"
  status: string; // e.g. "In progress", "Completed"
  subjects?: string[];
  achievements?: string[];
  placeholder?: boolean;
};

export const education: EducationEntry[] = [
  {
    degree: "BS Software Engineering",
    institution: "The Islamia University of Bahawalpur",
    period: "5th semester",
    status: "In progress",
    subjects: ["Theory of Automata", "Data Structures & Algorithms", "Software Engineering", "Machine Learning", "Database Systems"],
  },
];
