import type { Student, StudentFormData } from '@/types';

const STUDENTS_STORAGE_KEY = 'students_db_v3';
const STUDENT_ID_PREFIX = 'STU';

// Helper function to generate unique Student ID
const generateStudentId = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, '0');
  return `${STUDENT_ID_PREFIX}${timestamp}${random}`;
};


const REAL_STUDENTS_LIST = `
CS24001 - Abhishek Nityanand Raut
CS24006 - Ayush Sheshrao Bansod
CS24007 - Ayush Krishna Thakre
CS24009 - Gauri Sanjay Jaiswal
CS24010 - Harsh Vinod Bhagat
CS24011 - Himani Ramakant Charduke
CS24012 - Irfan Pirkhan Pathan
CS24013 - Isha Mohanrao Dahiake
CS24014 - Ishant Ishwar Gabhane
CS24015 - Kashish Sharif Kazi
CS24016 - Kavya Gopal Dhengare
CS24018 - Krushnali Sunil Ingale
CS24019 - Mangesh Sanjay Dhawde
CS24022 - Mithilesh Pramod Dhoble
CS24024 - Nandini Dnyaneshwar Dhote
CS24025 - Niraj Milind Yawalkar
CS24026 - Nupur Suresh Nag
CS24027 - Om Vinod Panchbhai
CS24028 - Prachi Suresh Narekar
CS24029 - Pratiksha Subhash Jambhulkar
CS24030 - Pritam Gajanan Helonde
CS24032 - Priyanshu Pramod Dahat
CS24038 - Sahil Rakesh Khobragade
CS24039 - Sakshi Purushottam Yadav
CS24040 - Sampada Lalchand Borkar
CS24044 - Shreya Wasnik
CS24045 - Shweta Vinay Mishra
CS24046 - Sonu Tulsi Rana
CS24047 - Sumaira Anjum Nakeeb Sheikh Ansari
CS24051 - Tanuja Krushna Choudhari
CS24052 - Tanvesh Ravi Punekar
CS24054 - Utkarsh Satyeshwar Kene
CS24055 - Utkarsh Rajendra Burande
CS24057 - Vaibhavkumar Surendra Pandey
CS24059 - Vedshree Rajesh Satpute
CS24060 - Vedant Nandkishor Behare
CS24061 - Vedant Sanjay Hanwate
CS24062 - Vinit Chakradhar Gharad
CS24063 - Yash Snehdeep Mankar
CS24064 - Aayushi Pravin Shelwatkar
CS24069 - Anshika Jagdish Masand
CS24076 - Bhavi Jitendra Thakkar
CS24077 - Deepakshi Santosh Funde
CS24079 - Diya Bhagwan Singh Rajput
CS24083 - Harshika Dineshrao Deshmukh
CS24087 - Ishita Pandey
CS24094 - Mitakshree Kishore Lonare
CS24097 - Niharika Sharma
CS24100 - Pravesh Bhupendra Chauhan
CS24115 - Suhani Pavankumar Pandey
CS24116 - Sukanya Suresh Raut
CS24121 - Trisha Sudhakar Kawale
CS24126 - Yukti Anil Agade
CS24135 - Ayush Manoj Parate
CS24148 - Kalyani Ravi Girsawale
CS24149 - Khushal Ananta Dhakate
CS24152 - Manoj Ravikant Jaybhaye
CS24153 - Mayank Praful Gadpal
CS24168 - Rutuja Satish Masharkar
CS24172 - Sarthak Ramesh Lokhande
CS24185 - Vatsal Rajesh Maske
CS24186 - Vedant Rajkumar Mankar
CS25D003 - Darshan Gajanan Lahase
CS25D004 - Darshan Raju Lad
CS25D006 - Dushant Suresh Sewatkar
CS25D012 - Palak Brajesh Bedi
CS25D013 - Palak Mohan Ajmire
CS25D017 - Rutika Chandrashekhar Naktode
CS25D018 - Sachi Vilas Gundawar
CS25D025 - Trupti Shilanand Hadke
`.trim().split('\n');

// Initialize storage with empty array if not exists
const initializeStorage = (): void => {
  if (!localStorage.getItem(STUDENTS_STORAGE_KEY)) {
    const seedStudents: Student[] = REAL_STUDENTS_LIST.map((line) => {
      const [usn, ...nameParts] = line.split(' - ');
      const fullName = nameParts.join(' - ');
      const nameTokens = fullName.split(' ');
      const firstName = nameTokens[0];
      const lastName = nameTokens[nameTokens.length - 1];

      // Generate realistic email
      const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${usn.toLowerCase()}@sbjitmr.edu.in`.replace(/[^a-z0-9@.]/g, '');

      return {
        id: crypto.randomUUID(),
        studentId: usn,
        fullName: fullName,
        email: email,
        phone: `+91 9${Math.floor(Math.random() * 1000000000).toString().padStart(9, '0')}`,
        dateOfBirth: `200${Math.floor(Math.random() * 5)}-0${Math.floor(Math.random() * 9) + 1}-1${Math.floor(Math.random() * 9)}`,
        gender: ['Ayush', 'Harsh', 'Irfan', 'Ishant', 'Mangesh', 'Mithilesh', 'Niraj', 'Om', 'Priyanshu', 'Sahil', 'Tanvesh', 'Utkarsh', 'Vaibhavkumar', 'Vedant', 'Vinit', 'Yash', 'Pravesh', 'Khushal', 'Manoj', 'Mayank', 'Sarthak', 'Vatsal', 'Darshan', 'Dushant'].includes(firstName) ? 'Male' : 'Female',
        department: 'Computer Science & Engineering (CSE)',
        course: 'B.Tech',
        academicYear: 'Third Year',
        address: 'Nagpur, Maharashtra',
        profileImageUrl: `https://i.pravatar.cc/150?u=${usn}`,
        status: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    });
    localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(seedStudents));
  }
};

// Get all students
export const getAllStudents = (): Student[] => {
  initializeStorage();
  const data = localStorage.getItem(STUDENTS_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Get student by ID
export const getStudentById = (id: string): Student | undefined => {
  const students = getAllStudents();
  return students.find((student) => student.id === id);
};

// Check if email already exists
export const emailExists = (email: string, excludeId?: string): boolean => {
  const students = getAllStudents();
  return students.some(
    (student) =>
      student.email.toLowerCase() === email.toLowerCase() &&
      student.id !== excludeId
  );
};

// Add new student
export const addStudent = (data: StudentFormData): Student => {
  const students = getAllStudents();

  if (emailExists(data.email)) {
    throw new Error('Email already exists');
  }

  const newStudent: Student = {
    id: generateStudentId(),
    ...data,
    studentId: generateStudentId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  students.push(newStudent);
  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));

  return newStudent;
};

// Update student
export const updateStudent = (id: string, data: Partial<StudentFormData>): Student => {
  const students = getAllStudents();
  const index = students.findIndex((student) => student.id === id);

  if (index === -1) {
    throw new Error('Student not found');
  }

  // Check if email is being changed and if new email already exists
  if (data.email && data.email !== students[index].email) {
    if (emailExists(data.email, id)) {
      throw new Error('Email already exists');
    }
  }

  students[index] = {
    ...students[index],
    ...data,
    id: students[index].id,
    studentId: students[index].studentId,
    createdAt: students[index].createdAt,
    updatedAt: new Date().toISOString(),
  };

  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));

  return students[index];
};

// Delete student
export const deleteStudent = (id: string): void => {
  const students = getAllStudents();
  const filtered = students.filter((student) => student.id !== id);

  if (filtered.length === students.length) {
    throw new Error('Student not found');
  }

  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(filtered));
};

// Search students
export const searchStudents = (query: string): Student[] => {
  const students = getAllStudents();
  const lowerQuery = query.toLowerCase();

  return students.filter(
    (student) =>
      student.fullName.toLowerCase().includes(lowerQuery) ||
      student.studentId.toLowerCase().includes(lowerQuery) ||
      student.email.toLowerCase().includes(lowerQuery) ||
      student.phone.includes(lowerQuery)
  );
};

// Filter students
export const filterStudents = (
  department?: string,
  course?: string,
  year?: string,
  status?: string,
  gender?: string
): Student[] => {
  let students = getAllStudents();

  if (department) {
    students = students.filter((s) => s.department === department);
  }
  if (course) {
    students = students.filter((s) => s.course === course);
  }
  if (year) {
    students = students.filter((s) => s.academicYear === year);
  }
  if (status) {
    students = students.filter((s) => s.status === status);
  }
  if (gender) {
    students = students.filter((s) => s.gender === gender);
  }

  return students;
};

// Sort students
export const sortStudents = (
  students: Student[],
  sortBy: 'name' | 'id' | 'department' | 'year',
  order: 'asc' | 'desc' = 'asc'
): Student[] => {
  const sorted = [...students].sort((a, b) => {
    let compareValue = 0;

    switch (sortBy) {
      case 'name':
        compareValue = a.fullName.localeCompare(b.fullName);
        break;
      case 'id':
        compareValue = a.studentId.localeCompare(b.studentId);
        break;
      case 'department':
        compareValue = a.department.localeCompare(b.department);
        break;
      case 'year':
        compareValue = a.academicYear.localeCompare(b.academicYear);
        break;
      default:
        break;
    }

    return order === 'asc' ? compareValue : -compareValue;
  });

  return sorted;
};

// Get unique values for filters
export const getUniqueValues = (field: keyof Student): string[] => {
  const students = getAllStudents();
  const values = students.map((s) => String(s[field]));
  return [...new Set(values)].sort();
};
