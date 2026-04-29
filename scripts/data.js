// ===== MOCK DATA FOR THE ENTIRE APPLICATION =====

window.AppData = {

  // Subjects / Courses
  subjects: [
    { code: 'CS601', name: 'Advanced Algorithms', credits: 4, dept: 'CSE', faculty: 'Dr. Murugan Selvam' },
    { code: 'CS602', name: 'Machine Learning', credits: 4, dept: 'CSE', faculty: 'Dr. Saraswathi Velu' },
    { code: 'CS603', name: 'Cloud Computing', credits: 3, dept: 'CSE', faculty: 'Prof. Arumugam Devanesan' },
    { code: 'CS604', name: 'Compiler Design', credits: 4, dept: 'CSE', faculty: 'Dr. Revathi Pillai' },
    { code: 'CS605', name: 'Computer Networks', credits: 3, dept: 'CSE', faculty: 'Prof. Senthil Bharathi' },
    { code: 'MA601', name: 'Numerical Methods', credits: 3, dept: 'MATH', faculty: 'Dr. Priya Natarajan' },
    { code: 'EC601', name: 'VLSI Design', credits: 4, dept: 'ECE', faculty: 'Dr. Kannan Manickam' },
    { code: 'ME601', name: 'Finite Element Analysis', credits: 3, dept: 'MECH', faculty: 'Prof. Rajagopal Jayaraman' },
  ],

  // Exam Schedule
  exams: [
    { id: 1, subjectCode: 'CS601', subjectName: 'Advanced Algorithms', date: '2025-11-10', timeSlot: '09:00–12:00', room: 'A101', invigilator: 'Prof. Arumugam Devanesan', students: 62, status: 'scheduled' },
    { id: 2, subjectCode: 'CS602', subjectName: 'Machine Learning', date: '2025-11-11', timeSlot: '14:00–17:00', room: 'B203', invigilator: 'Dr. Revathi Pillai', students: 58, status: 'scheduled' },
    { id: 3, subjectCode: 'CS603', subjectName: 'Cloud Computing', date: '2025-11-12', timeSlot: '09:00–12:00', room: 'A101', invigilator: 'Dr. Saraswathi Velu', students: 55, status: 'scheduled' },
    { id: 4, subjectCode: 'CS604', subjectName: 'Compiler Design', date: '2025-11-13', timeSlot: '14:00–17:00', room: 'C105', invigilator: 'Prof. Senthil Bharathi', students: 60, status: 'scheduled' },
    { id: 5, subjectCode: 'CS605', subjectName: 'Computer Networks', date: '2025-11-14', timeSlot: '09:00–12:00', room: 'B203', invigilator: 'Dr. Murugan Selvam', students: 57, status: 'scheduled' },
    { id: 6, subjectCode: 'MA601', subjectName: 'Numerical Methods', date: '2025-11-10', timeSlot: '14:00–17:00', room: 'D201', invigilator: 'Dr. Kannan Manickam', students: 90, status: 'scheduled' },
    { id: 7, subjectCode: 'EC601', subjectName: 'VLSI Design', date: '2025-11-15', timeSlot: '09:00–12:00', room: 'E301', invigilator: 'Dr. Priya Natarajan', students: 45, status: 'scheduled' },
    { id: 8, subjectCode: 'ME601', subjectName: 'Finite Element Analysis', date: '2025-11-15', timeSlot: '14:00–17:00', room: 'F401', invigilator: 'Prof. Rajagopal Jayaraman', students: 38, status: 'scheduled' },
  ],

  // Rooms
  rooms: [
    { id: 'A101', name: 'Lecture Hall A', building: 'Block A', capacity: 80, type: 'Lecture Hall', facilities: ['Projector', 'AC', 'CCTV'] },
    { id: 'B203', name: 'Smart Room B2', building: 'Block B', capacity: 60, type: 'Seminar Hall', facilities: ['Projector', 'AC', 'Smartboard'] },
    { id: 'C105', name: 'Lab C', building: 'Block C', capacity: 40, type: 'Computer Lab', facilities: ['AC', 'CCTV', 'Computers'] },
    { id: 'D201', name: 'Main Auditorium', building: 'Block D', capacity: 120, type: 'Auditorium', facilities: ['Projector', 'AC', 'PA System'] },
    { id: 'E301', name: 'Electronics Lab', building: 'Block E', capacity: 50, type: 'Lab', facilities: ['AC', 'CCTV'] },
    { id: 'F401', name: 'Workshop Hall', building: 'Block F', capacity: 60, type: 'Workshop', facilities: ['CCTV'] },
    { id: 'G102', name: 'Conference Room', building: 'Block G', capacity: 30, type: 'Conference', facilities: ['Projector', 'AC'] },
  ],

  // Invigilators
  invigilators: [
    { id: 1, name: 'Dr. Murugan Selvam', dept: 'CSE', email: 'murugan@university.edu', phone: '9400112233', assigned: 1, maxLoad: 3 },
    { id: 2, name: 'Dr. Saraswathi Velu', dept: 'CSE', email: 'saraswathi@university.edu', phone: '9400112244', assigned: 1, maxLoad: 3 },
    { id: 3, name: 'Prof. Arumugam Devanesan', dept: 'CSE', email: 'arumugam@university.edu', phone: '9400112255', assigned: 1, maxLoad: 3 },
    { id: 4, name: 'Dr. Revathi Pillai', dept: 'CSE', email: 'revathi@university.edu', phone: '9400112266', assigned: 1, maxLoad: 3 },
    { id: 5, name: 'Prof. Senthil Bharathi', dept: 'CSE', email: 'senthil@university.edu', phone: '9400112277', assigned: 1, maxLoad: 3 },
    { id: 6, name: 'Dr. Priya Natarajan', dept: 'MATH', email: 'priya@university.edu', phone: '9400112288', assigned: 1, maxLoad: 3 },
    { id: 7, name: 'Dr. Kannan Manickam', dept: 'ECE', email: 'kannan@university.edu', phone: '9400112299', assigned: 1, maxLoad: 3 },
    { id: 8, name: 'Prof. Rajagopal Jayaraman', dept: 'MECH', email: 'rajagopal@university.edu', phone: '9400112200', assigned: 1, maxLoad: 3 },
    { id: 9, name: 'Dr. Anitha Saravanan', dept: 'CSE', email: 'anitha@university.edu', phone: '9400112201', assigned: 0, maxLoad: 3 },
    { id: 10, name: 'Prof. Venkatesan Ramaswamy', dept: 'MATH', email: 'venkatesan@university.edu', phone: '9400112202', assigned: 0, maxLoad: 3 },
  ],

  // Students
  students: [
    { id: 'CS21001', name: 'Arjun Saravanan', dept: 'CSE', sem: 6, section: 'A' },
    { id: 'CS21002', name: 'Bhavani Sundaram', dept: 'CSE', sem: 6, section: 'A' },
    { id: 'CS21003', name: 'Chandran Rajendran', dept: 'CSE', sem: 6, section: 'A' },
    { id: 'CS21004', name: 'Divya Murugesan', dept: 'CSE', sem: 6, section: 'A' },
    { id: 'CS21005', name: 'Elango Murugan', dept: 'CSE', sem: 6, section: 'B' },
    { id: 'CS21006', name: 'Fathima Mohamed', dept: 'CSE', sem: 6, section: 'B' },
    { id: 'CS21007', name: 'Gowtham Thirumalai', dept: 'CSE', sem: 6, section: 'B' },
    { id: 'CS21008', name: 'Harini Iyer', dept: 'CSE', sem: 6, section: 'B' },
  ],

  // Marks data  [studentId -> {subjectCode -> marks}]
  marks: {
    'CS21001': { CS601: 82, CS602: 78, CS603: 90, CS604: 71, CS605: 85 },
    'CS21002': { CS601: 91, CS602: 88, CS603: 75, CS604: 84, CS605: 92 },
    'CS21003': { CS601: 65, CS602: 59, CS603: 68, CS604: 55, CS605: 63 },
    'CS21004': { CS601: 74, CS602: 80, CS603: 72, CS605: 77 }, // CS604 not yet entered
    'CS21005': { CS601: 88, CS602: 94, CS603: 87, CS604: 91, CS605: 89 },
    'CS21006': { CS601: 45, CS602: 52, CS603: 48, CS604: 43, CS605: 50 },
    'CS21007': { CS601: 70, CS602: 65, CS603: 71, CS604: 68, CS605: 66 },
    'CS21008': { CS601: 95, CS602: 97, CS603: 93, CS604: 96, CS605: 94 },
  },

  // Conflicts
  conflicts: [
    { id: 1, type: 'Room Double-Booking', severity: 'high', description: 'Room A101 is assigned to both CS601 and an administrative event on Nov 10 at 09:00–12:00.', exam1: 'CS601 – Advanced Algorithms', resolution: 'Move CS601 to Room G102 or reschedule to afternoon slot.' },
    { id: 2, type: 'Student Clash', severity: 'medium', description: '3 students (CS21003, CS21007, CS21008) are registered in both CS603 and a practical exam on the same day (Nov 12).', exam1: 'CS603 – Cloud Computing', resolution: 'Shift practical exam to Nov 16 or arrange separate sitting.' },
    { id: 3, type: 'Invigilator Unavailability', severity: 'medium', description: 'Prof. Senthil Bharathi has reported leave on Nov 13. CS604 Compiler Design invigilator slot is vacant.', exam1: 'CS604 – Compiler Design', resolution: 'Auto-assign Dr. Anitha Saravanan or Prof. Venkatesan Ramaswamy as replacement.' },
  ],

  // Notifications
  notifications: [
    { id: 1, type: 'alert', title: 'Conflict Detected', desc: 'Room A101 double-booking on Nov 10. Immediate action needed.', time: '2 hours ago', read: false, audience: 'admin' },
    { id: 2, type: 'schedule', title: 'Timetable Published', desc: 'Semester VI exam timetable has been published. All students notified via email.', time: '1 day ago', read: false, audience: 'all' },
    { id: 3, type: 'result', title: 'Results Processed', desc: 'CS601 Advanced Algorithms results processed. 62/62 marks entered and validated.', time: '2 days ago', read: false, audience: 'admin' },
    { id: 4, type: 'info', title: 'Hall Ticket Generation', desc: 'Hall tickets for Semester VI exams are ready for download.', time: '3 days ago', read: true, audience: 'student' },
    { id: 5, type: 'schedule', title: 'Invigilator Duty Reminder', desc: 'You have an invigilator duty assigned for CS602 on Nov 11, 14:00.', time: '3 days ago', read: true, audience: 'faculty' },
  ],

  // Grade scale (marks out of 100)
  gradeScale: [
    { min: 90, grade: 'O',  points: 10, label: 'Outstanding' },
    { min: 80, grade: 'A+', points: 9,  label: 'Excellent' },
    { min: 70, grade: 'A',  points: 8,  label: 'Very Good' },
    { min: 60, grade: 'B+', points: 7,  label: 'Good' },
    { min: 50, grade: 'B',  points: 6,  label: 'Above Average' },
    { min: 40, grade: 'C',  points: 5,  label: 'Average' },
    { min: 0,  grade: 'F',  points: 0,  label: 'Fail' },
  ],
};

// Helper: calculate grade from marks
window.getGrade = function(marks) {
  if (marks == null || marks === '' || isNaN(marks)) return { grade: 'NA', points: 0, cssClass: 'grade-NA' };
  const scale = AppData.gradeScale;
  for (const g of scale) {
    if (marks >= g.min) {
      const css = g.grade === 'O' ? 'grade-O'
        : g.grade === 'A+' ? 'grade-Ap'
        : g.grade === 'A' ? 'grade-A'
        : g.grade === 'B+' ? 'grade-Bp'
        : g.grade === 'B' ? 'grade-B'
        : g.grade === 'C' ? 'grade-C'
        : 'grade-F';
      return { grade: g.grade, points: g.points, cssClass: css };
    }
  }
  return { grade: 'F', points: 0, cssClass: 'grade-F' };
};

// Helper: calculate GPA for a student
window.calcGPA = function(studentId) {
  const student = AppData.students.find(s => s.id === studentId);
  if (!student) return null;
  const marks = AppData.marks[studentId] || {};
  const subjects = AppData.subjects.filter(s => s.dept === 'CSE'); // simplified
  let totalPoints = 0;
  let totalCredits = 0;
  for (const subj of subjects) {
    const m = marks[subj.code];
    if (m != null) {
      const g = getGrade(m);
      totalPoints += g.points * subj.credits;
      totalCredits += subj.credits;
    }
  }
  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 'N/A';
};
