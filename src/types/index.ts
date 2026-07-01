export interface Student {
  id: string;
  fullName: string;
  studentId: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  course: string;
  academicYear: string;
  address: string;
  profileImageUrl?: string;
  status: 'Active' | 'Inactive' | 'Graduated';
  createdAt: string;
  updatedAt: string;
}

export interface StudentFormData {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  department: string;
  course: string;
  academicYear: string;
  address: string;
  profileImageUrl?: string;
  status: 'Active' | 'Inactive' | 'Graduated';
}

export interface DashboardStats {
  totalStudents: number;
  activeStudents: number;
  inactiveStudents: number;
  graduatedStudents: number;
  departments: string[];
  courses: string[];
}

export interface FilterOptions {
  department?: string;
  course?: string;
  year?: string;
  gender?: string;
  status?: string;
  searchTerm?: string;
}
