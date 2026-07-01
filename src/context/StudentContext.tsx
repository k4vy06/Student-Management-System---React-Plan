import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Student, StudentFormData, FilterOptions } from '@/types';
import * as studentService from '@/services/studentService';

interface StudentContextType {
  students: Student[];
  filteredStudents: Student[];
  loading: boolean;
  error: string | null;
  filters: FilterOptions;
  sortBy: 'name' | 'id' | 'department' | 'year';
  sortOrder: 'asc' | 'desc';
  addStudent: (data: StudentFormData) => Promise<Student>;
  updateStudent: (id: string, data: Partial<StudentFormData>) => Promise<Student>;
  deleteStudent: (id: string) => Promise<void>;
  setFilters: (filters: FilterOptions) => void;
  clearFilters: () => void;
  setSorting: (sortBy: 'name' | 'id' | 'department' | 'year', order?: 'asc' | 'desc') => void;
  refreshStudents: () => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export const StudentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFiltersState] = useState<FilterOptions>({});
  const [sortBy, setSortByState] = useState<'name' | 'id' | 'department' | 'year'>('name');
  const [sortOrder, setSortOrderState] = useState<'asc' | 'desc'>('asc');

  // Load students on mount
  useEffect(() => {
    refreshStudents();
  }, []);

  // Apply filters and sorting when students change or filters change
  useEffect(() => {
    applyFiltersAndSorting();
  }, [students, filters, sortBy, sortOrder]);

  const refreshStudents = useCallback(() => {
    try {
      setLoading(true);
      const data = studentService.getAllStudents();
      setStudents(data);
      setError(null);
    } catch (err) {
      setError('Failed to load students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const applyFiltersAndSorting = useCallback(() => {
    let result = [...students];

    // Apply filters
    if (filters.searchTerm) {
      result = studentService.searchStudents(filters.searchTerm);
    } else {
      result = studentService.filterStudents(
        filters.department,
        filters.course,
        filters.year,
        filters.status,
        filters.gender
      );
    }

    // Apply sorting
    result = studentService.sortStudents(result, sortBy, sortOrder);
    setFilteredStudents(result);
  }, [students, filters, sortBy, sortOrder]);

  const handleAddStudent = useCallback(
    async (data: StudentFormData) => {
      try {
        setLoading(true);
        const newStudent = studentService.addStudent(data);
        setStudents((prev) => [...prev, newStudent]);
        setError(null);
        return newStudent;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to add student';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleUpdateStudent = useCallback(
    async (id: string, data: Partial<StudentFormData>) => {
      try {
        setLoading(true);
        const updated = studentService.updateStudent(id, data);
        setStudents((prev) =>
          prev.map((student) => (student.id === id ? updated : student))
        );
        setError(null);
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update student';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleDeleteStudent = useCallback(
    async (id: string) => {
      try {
        setLoading(true);
        studentService.deleteStudent(id);
        setStudents((prev) => prev.filter((student) => student.id !== id));
        setError(null);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete student';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleSetFilters = useCallback((newFilters: FilterOptions) => {
    setFiltersState(newFilters);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFiltersState({});
  }, []);

  const handleSetSorting = useCallback(
    (newSortBy: 'name' | 'id' | 'department' | 'year', order?: 'asc' | 'desc') => {
      setSortByState(newSortBy);
      if (order) {
        setSortOrderState(order);
      }
    },
    []
  );

  return (
    <StudentContext.Provider
      value={{
        students,
        filteredStudents,
        loading,
        error,
        filters,
        sortBy,
        sortOrder,
        addStudent: handleAddStudent,
        updateStudent: handleUpdateStudent,
        deleteStudent: handleDeleteStudent,
        setFilters: handleSetFilters,
        clearFilters: handleClearFilters,
        setSorting: handleSetSorting,
        refreshStudents,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
};

export const useStudent = (): StudentContextType => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within StudentProvider');
  }
  return context;
};
