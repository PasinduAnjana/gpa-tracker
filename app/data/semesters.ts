export interface Subject {
  code: string;
  title: string;
  credits: number;
  isNonGpa?: boolean;
}

export interface Semester {
  id: string;
  title: string;
  subjects: Subject[];
}

export const SEMESTER_DATA: Semester[] = [
  {
    id: "y1s1",
    title: "Year 1 - Semester 1",
    subjects: [
      { code: "IS 1201", title: "Programming and Problem Solving", credits: 3 },
      { code: "IS 1202", title: "Computer Systems", credits: 2 },
      { code: "IS 1203", title: "Foundations of Information Systems", credits: 2 },
      { code: "IS 1204", title: "Fundamentals of Software Engineering", credits: 2 },
      { code: "IS 1205", title: "Introduction to Management", credits: 2 },
      { code: "IS 1206", title: "Mathematics for Computing", credits: 2 },
      { code: "IS 1207", title: "Internet and Web Technologies", credits: 3 },
      { code: "EN 1201", title: "Communication Skills", credits: 1, isNonGpa: true },
      { code: "EN 1202", title: "Application Laboratory", credits: 1, isNonGpa: true },
    ],
  },
  {
    id: "y1s2",
    title: "Year 1 - Semester 2",
    subjects: [
      { code: "IS 1208", title: "Systems Analysis and Design", credits: 2 },
      { code: "IS 1209", title: "Information Technology Project Management", credits: 2 },
      { code: "IS 1210", title: "Database Systems", credits: 3 },
      { code: "IS 1211", title: "Computer Networks", credits: 3 },
      { code: "IS 1212", title: "Probability and Statistics", credits: 3 },
      { code: "IS 1213", title: "Organizational Behavior", credits: 2 },
      { code: "IS 1214", title: "Data Structures and Algorithms", credits: 3 },
      { code: "EN 1203", title: "Aesthetic Studies", credits: 1, isNonGpa: true },
    ],
  },
  {
    id: "y2s1",
    title: "Year 2 - Semester 1",
    subjects: [
      { code: "IS 2201", title: "Group Project", credits: 4 },
      { code: "IS 2202", title: "Advanced Data Structures and Algorithms", credits: 2 },
      { code: "IS 2203", title: "Object Oriented Programming", credits: 3 },
      { code: "IS 2204", title: "Information Systems Security", credits: 2 },
      { code: "IS 2205", title: "Mobile Application Design and Development", credits: 3 },
      { code: "IS 2206", title: "Business Process Management", credits: 3 },
      { code: "IS 2207", title: "Electronics and Physical Computing", credits: 3 },
    ],
  },
  {
    id: "y2s2",
    title: "Year 2 - Semester 2",
    subjects: [
      { code: "IS 2208", title: "Information Systems Management and Strategy", credits: 2 },
      { code: "IS 2209", title: "Data Management and Governance", credits: 4 },
      { code: "IS 2210", title: "Applied Data Science", credits: 3 },
      { code: "IS 2211", title: "UI/UX Design", credits: 3 },
      { code: "IS 2212", title: "Cloud Infrastructure and Applications", credits: 2 },
      { code: "EN 2201", title: "Entrepreneurship", credits: 2, isNonGpa: true },
    ],
  },
];
