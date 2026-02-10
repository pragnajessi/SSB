export type RiskLevel = "Normal" | "Early Concern" | "Needs Attention";

export interface Student {
  id: string;
  name: string;
  department: string;
  year: number;
  attendance: number;
  marks: number;
  riskLevel: RiskLevel;
  email: string;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  email: string;
  phone: string;
  department: string;
  avatar: string;
}

export interface ClassData {
  name: string;
  students: number;
  attendanceTrend: { month: string; value: number }[];
  marksTrend: { month: string; value: number }[];
  avgAttendance: number;
  avgMarks: number;
}

export const students: Student[] = [
  { id: "STU001", name: "Aarav Sharma", department: "Computer Science", year: 2, attendance: 92, marks: 85, riskLevel: "Normal", email: "aarav@edu.com" },
  { id: "STU002", name: "Priya Patel", department: "Electronics", year: 3, attendance: 78, marks: 62, riskLevel: "Early Concern", email: "priya@edu.com" },
  { id: "STU003", name: "Rahul Gupta", department: "Mechanical", year: 1, attendance: 55, marks: 45, riskLevel: "Needs Attention", email: "rahul@edu.com" },
  { id: "STU004", name: "Sneha Reddy", department: "Computer Science", year: 4, attendance: 88, marks: 91, riskLevel: "Normal", email: "sneha@edu.com" },
  { id: "STU005", name: "Vikram Singh", department: "Civil", year: 2, attendance: 65, marks: 58, riskLevel: "Early Concern", email: "vikram@edu.com" },
  { id: "STU006", name: "Ananya Das", department: "Electronics", year: 3, attendance: 48, marks: 39, riskLevel: "Needs Attention", email: "ananya@edu.com" },
  { id: "STU007", name: "Karthik Nair", department: "Computer Science", year: 1, attendance: 95, marks: 88, riskLevel: "Normal", email: "karthik@edu.com" },
  { id: "STU008", name: "Meera Iyer", department: "Mechanical", year: 2, attendance: 72, marks: 65, riskLevel: "Early Concern", email: "meera@edu.com" },
  { id: "STU009", name: "Arjun Kumar", department: "Civil", year: 4, attendance: 50, marks: 42, riskLevel: "Needs Attention", email: "arjun@edu.com" },
  { id: "STU010", name: "Divya Menon", department: "Computer Science", year: 3, attendance: 90, marks: 82, riskLevel: "Normal", email: "divya@edu.com" },
  { id: "STU011", name: "Rohan Joshi", department: "Electronics", year: 1, attendance: 83, marks: 76, riskLevel: "Normal", email: "rohan@edu.com" },
  { id: "STU012", name: "Kavya Rao", department: "Mechanical", year: 2, attendance: 60, marks: 52, riskLevel: "Early Concern", email: "kavya@edu.com" },
  { id: "STU013", name: "Aditya Bhatt", department: "Civil", year: 3, attendance: 45, marks: 38, riskLevel: "Needs Attention", email: "aditya@edu.com" },
  { id: "STU014", name: "Ishita Verma", department: "Computer Science", year: 4, attendance: 96, marks: 94, riskLevel: "Normal", email: "ishita@edu.com" },
  { id: "STU015", name: "Nikhil Tiwari", department: "Electronics", year: 1, attendance: 70, marks: 60, riskLevel: "Early Concern", email: "nikhil@edu.com" },
];

export const teachers: Teacher[] = [
  { id: "T001", name: "Dr. Ramesh Krishnan", subject: "Data Structures", email: "ramesh.k@edu.com", phone: "+91 98765 43210", department: "Computer Science", avatar: "RK" },
  { id: "T002", name: "Prof. Sunita Agarwal", subject: "Digital Electronics", email: "sunita.a@edu.com", phone: "+91 98765 43211", department: "Electronics", avatar: "SA" },
  { id: "T003", name: "Dr. Manoj Pillai", subject: "Thermodynamics", email: "manoj.p@edu.com", phone: "+91 98765 43212", department: "Mechanical", avatar: "MP" },
  { id: "T004", name: "Prof. Lakshmi Nair", subject: "Structural Analysis", email: "lakshmi.n@edu.com", phone: "+91 98765 43213", department: "Civil", avatar: "LN" },
  { id: "T005", name: "Dr. Arvind Saxena", subject: "Machine Learning", email: "arvind.s@edu.com", phone: "+91 98765 43214", department: "Computer Science", avatar: "AS" },
  { id: "T006", name: "Prof. Deepa Sharma", subject: "Communication Systems", email: "deepa.s@edu.com", phone: "+91 98765 43215", department: "Electronics", avatar: "DS" },
];

export const classes: ClassData[] = [
  {
    name: "Class A", students: 45,
    attendanceTrend: [{ month: "Jan", value: 88 }, { month: "Feb", value: 85 }, { month: "Mar", value: 82 }, { month: "Apr", value: 86 }, { month: "May", value: 90 }],
    marksTrend: [{ month: "Jan", value: 72 }, { month: "Feb", value: 75 }, { month: "Mar", value: 70 }, { month: "Apr", value: 78 }, { month: "May", value: 80 }],
    avgAttendance: 86, avgMarks: 75,
  },
  {
    name: "Class B", students: 42,
    attendanceTrend: [{ month: "Jan", value: 80 }, { month: "Feb", value: 78 }, { month: "Mar", value: 75 }, { month: "Apr", value: 82 }, { month: "May", value: 84 }],
    marksTrend: [{ month: "Jan", value: 68 }, { month: "Feb", value: 65 }, { month: "Mar", value: 70 }, { month: "Apr", value: 72 }, { month: "May", value: 74 }],
    avgAttendance: 80, avgMarks: 70,
  },
  {
    name: "Class C", students: 38,
    attendanceTrend: [{ month: "Jan", value: 72 }, { month: "Feb", value: 68 }, { month: "Mar", value: 65 }, { month: "Apr", value: 70 }, { month: "May", value: 74 }],
    marksTrend: [{ month: "Jan", value: 60 }, { month: "Feb", value: 58 }, { month: "Mar", value: 62 }, { month: "Apr", value: 65 }, { month: "May", value: 68 }],
    avgAttendance: 70, avgMarks: 63,
  },
  {
    name: "Class D", students: 50,
    attendanceTrend: [{ month: "Jan", value: 92 }, { month: "Feb", value: 90 }, { month: "Mar", value: 88 }, { month: "Apr", value: 91 }, { month: "May", value: 93 }],
    marksTrend: [{ month: "Jan", value: 82 }, { month: "Feb", value: 80 }, { month: "Mar", value: 85 }, { month: "Apr", value: 83 }, { month: "May", value: 86 }],
    avgAttendance: 91, avgMarks: 83,
  },
  {
    name: "Class E", students: 35,
    attendanceTrend: [{ month: "Jan", value: 65 }, { month: "Feb", value: 62 }, { month: "Mar", value: 58 }, { month: "Apr", value: 60 }, { month: "May", value: 66 }],
    marksTrend: [{ month: "Jan", value: 55 }, { month: "Feb", value: 52 }, { month: "Mar", value: 50 }, { month: "Apr", value: 56 }, { month: "May", value: 58 }],
    avgAttendance: 62, avgMarks: 54,
  },
  {
    name: "Class F", students: 40,
    attendanceTrend: [{ month: "Jan", value: 85 }, { month: "Feb", value: 83 }, { month: "Mar", value: 80 }, { month: "Apr", value: 84 }, { month: "May", value: 87 }],
    marksTrend: [{ month: "Jan", value: 75 }, { month: "Feb", value: 73 }, { month: "Mar", value: 76 }, { month: "Apr", value: 78 }, { month: "May", value: 80 }],
    avgAttendance: 84, avgMarks: 76,
  },
];

export const selfCheckQuestions = [
  { id: 1, question: "How often do you feel overwhelmed by your academic workload?", options: ["Never", "Sometimes", "Often", "Always"] },
  { id: 2, question: "Do you find it difficult to concentrate during lectures?", options: ["Never", "Sometimes", "Often", "Always"] },
  { id: 3, question: "How often do you miss classes without a valid reason?", options: ["Never", "Rarely", "Sometimes", "Frequently"] },
  { id: 4, question: "Do you feel motivated to complete assignments on time?", options: ["Always", "Usually", "Sometimes", "Rarely"] },
  { id: 5, question: "How would you rate your interaction with teachers?", options: ["Excellent", "Good", "Average", "Poor"] },
  { id: 6, question: "Do you feel comfortable asking for help when needed?", options: ["Always", "Usually", "Sometimes", "Never"] },
  { id: 7, question: "How often do you feel isolated from your peers?", options: ["Never", "Rarely", "Sometimes", "Often"] },
  { id: 8, question: "Are you satisfied with your academic performance?", options: ["Very", "Somewhat", "Not really", "Not at all"] },
];

export const studentAttendance = {
  dayWise: [
    { date: "2025-02-03", status: "Present" },
    { date: "2025-02-04", status: "Present" },
    { date: "2025-02-05", status: "Absent" },
    { date: "2025-02-06", status: "Present" },
    { date: "2025-02-07", status: "Present" },
    { date: "2025-02-10", status: "Present" },
    { date: "2025-02-11", status: "Late" },
    { date: "2025-02-12", status: "Present" },
    { date: "2025-02-13", status: "Absent" },
    { date: "2025-02-14", status: "Present" },
  ],
  periodWise: [
    { period: "Period 1", subject: "Data Structures", status: "Present" },
    { period: "Period 2", subject: "Mathematics", status: "Present" },
    { period: "Period 3", subject: "Physics", status: "Absent" },
    { period: "Period 4", subject: "English", status: "Present" },
    { period: "Period 5", subject: "Machine Learning", status: "Present" },
    { period: "Period 6", subject: "Lab", status: "Present" },
  ],
};

export const studentMarks = [
  { subject: "Data Structures", internal1: 42, internal2: 38, assignment: 18, total: 98, grade: "A+" },
  { subject: "Mathematics", internal1: 35, internal2: 32, assignment: 16, total: 83, grade: "A" },
  { subject: "Physics", internal1: 28, internal2: 30, assignment: 14, total: 72, grade: "B+" },
  { subject: "English", internal1: 40, internal2: 42, assignment: 19, total: 101, grade: "A+" },
  { subject: "Machine Learning", internal1: 38, internal2: 36, assignment: 17, total: 91, grade: "A" },
  { subject: "Lab", internal1: 44, internal2: 43, assignment: 20, total: 107, grade: "A+" },
];

export const timetables: Record<string, { time: string; mon: string; tue: string; wed: string; thu: string; fri: string }[]> = {
  "Class A": [
    { time: "9:00-10:00", mon: "Data Structures", tue: "Mathematics", wed: "Physics", thu: "English", fri: "ML" },
    { time: "10:00-11:00", mon: "Mathematics", tue: "Physics", wed: "Data Structures", thu: "ML", fri: "English" },
    { time: "11:15-12:15", mon: "Physics", tue: "English", wed: "ML", thu: "Data Structures", fri: "Mathematics" },
    { time: "1:00-2:00", mon: "Lab", tue: "Lab", wed: "English", thu: "Physics", fri: "Data Structures" },
    { time: "2:00-3:00", mon: "Lab", tue: "Lab", wed: "Tutorial", thu: "Tutorial", fri: "Lab" },
  ],
  "Class B": [
    { time: "9:00-10:00", mon: "Electronics", tue: "Signals", wed: "Networks", thu: "Math II", fri: "Communication" },
    { time: "10:00-11:00", mon: "Signals", tue: "Networks", wed: "Electronics", thu: "Communication", fri: "Math II" },
    { time: "11:15-12:15", mon: "Networks", tue: "Math II", wed: "Communication", thu: "Electronics", fri: "Signals" },
    { time: "1:00-2:00", mon: "Lab", tue: "Lab", wed: "Math II", thu: "Networks", fri: "Electronics" },
    { time: "2:00-3:00", mon: "Lab", tue: "Lab", wed: "Tutorial", thu: "Tutorial", fri: "Lab" },
  ],
  "Class C": [
    { time: "9:00-10:00", mon: "Thermodynamics", tue: "Mechanics", wed: "Materials", thu: "Drawing", fri: "Fluid Mech" },
    { time: "10:00-11:00", mon: "Mechanics", tue: "Materials", wed: "Thermodynamics", thu: "Fluid Mech", fri: "Drawing" },
    { time: "11:15-12:15", mon: "Materials", tue: "Drawing", wed: "Fluid Mech", thu: "Thermodynamics", fri: "Mechanics" },
    { time: "1:00-2:00", mon: "Workshop", tue: "Workshop", wed: "Drawing", thu: "Materials", fri: "Thermodynamics" },
    { time: "2:00-3:00", mon: "Workshop", tue: "Workshop", wed: "Tutorial", thu: "Tutorial", fri: "Workshop" },
  ],
  "Class D": [
    { time: "9:00-10:00", mon: "Structures", tue: "Surveying", wed: "Concrete", thu: "Geo Tech", fri: "Hydrology" },
    { time: "10:00-11:00", mon: "Surveying", tue: "Concrete", wed: "Structures", thu: "Hydrology", fri: "Geo Tech" },
    { time: "11:15-12:15", mon: "Concrete", tue: "Geo Tech", wed: "Hydrology", thu: "Structures", fri: "Surveying" },
    { time: "1:00-2:00", mon: "Field Work", tue: "Field Work", wed: "Geo Tech", thu: "Concrete", fri: "Structures" },
    { time: "2:00-3:00", mon: "Field Work", tue: "Field Work", wed: "Tutorial", thu: "Tutorial", fri: "Field Work" },
  ],
  "Class E": [
    { time: "9:00-10:00", mon: "Algorithms", tue: "OS", wed: "DBMS", thu: "Networks", fri: "AI" },
    { time: "10:00-11:00", mon: "OS", tue: "DBMS", wed: "Algorithms", thu: "AI", fri: "Networks" },
    { time: "11:15-12:15", mon: "DBMS", tue: "Networks", wed: "AI", thu: "Algorithms", fri: "OS" },
    { time: "1:00-2:00", mon: "Lab", tue: "Lab", wed: "Networks", thu: "DBMS", fri: "Algorithms" },
    { time: "2:00-3:00", mon: "Lab", tue: "Lab", wed: "Tutorial", thu: "Tutorial", fri: "Lab" },
  ],
  "Class F": [
    { time: "9:00-10:00", mon: "Microprocessor", tue: "VLSI", wed: "Control Sys", thu: "DSP", fri: "Embedded" },
    { time: "10:00-11:00", mon: "VLSI", tue: "Control Sys", wed: "Microprocessor", thu: "Embedded", fri: "DSP" },
    { time: "11:15-12:15", mon: "Control Sys", tue: "DSP", wed: "Embedded", thu: "Microprocessor", fri: "VLSI" },
    { time: "1:00-2:00", mon: "Lab", tue: "Lab", wed: "DSP", thu: "Control Sys", fri: "Microprocessor" },
    { time: "2:00-3:00", mon: "Lab", tue: "Lab", wed: "Tutorial", thu: "Tutorial", fri: "Lab" },
  ],
};

export const announcements = [
  { id: 1, title: "Mid-term Examination Schedule", date: "Feb 15, 2025", content: "Mid-term exams will begin from March 1st. Please check the notice board for detailed schedule." },
  { id: 2, title: "Workshop on AI & ML", date: "Feb 12, 2025", content: "A two-day workshop on AI and ML will be conducted on Feb 20-21. Register through the department office." },
  { id: 3, title: "Library Hours Extended", date: "Feb 10, 2025", content: "Library will remain open until 10 PM during exam preparation period starting Feb 25." },
  { id: 4, title: "Sports Day Registration", date: "Feb 8, 2025", content: "Annual sports day is on March 15. Register for events before Feb 28." },
];

export const assignments = [
  { id: 1, title: "Data Structures Assignment 3", class: "Class A", dueDate: "Feb 20, 2025", submitted: 38, total: 45, status: "Active" },
  { id: 2, title: "Digital Electronics Lab Report", class: "Class B", dueDate: "Feb 18, 2025", submitted: 42, total: 42, status: "Completed" },
  { id: 3, title: "Thermodynamics Problem Set", class: "Class C", dueDate: "Feb 22, 2025", submitted: 20, total: 38, status: "Active" },
  { id: 4, title: "Structural Analysis Project", class: "Class D", dueDate: "Feb 25, 2025", submitted: 10, total: 50, status: "Active" },
  { id: 5, title: "Algorithm Design Challenge", class: "Class E", dueDate: "Feb 15, 2025", submitted: 35, total: 35, status: "Completed" },
  { id: 6, title: "VLSI Design Simulation", class: "Class F", dueDate: "Feb 28, 2025", submitted: 15, total: 40, status: "Active" },
];

export const notifications = [
  { id: 1, title: "Assignment Due Tomorrow", message: "Data Structures Assignment 3 is due tomorrow. Don't forget to submit!", type: "warning", time: "2 hours ago" },
  { id: 2, title: "Marks Updated", message: "Your Machine Learning internal marks have been updated.", type: "info", time: "5 hours ago" },
  { id: 3, title: "Attendance Alert", message: "Your attendance in Physics is below 75%. Please attend regularly.", type: "danger", time: "1 day ago" },
  { id: 4, title: "New Announcement", message: "Workshop on AI & ML registration is now open.", type: "info", time: "2 days ago" },
];
