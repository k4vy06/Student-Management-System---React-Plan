import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Trash2, Edit, Eye } from 'lucide-react';
import { useStudent } from '@/context/StudentContext';
import { StudentForm } from '@/components/forms/StudentForm';
import type { StudentFormData } from '@/types';
import { DEPARTMENTS, COURSES, ACADEMIC_YEARS, STATUS_OPTIONS, GENDER_OPTIONS } from '@/data/constants';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { toast } from 'react-toastify';

export const StudentsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    filteredStudents,
    loading,
    error,
    filters,
    setFilters,
    clearFilters,
    sortBy,
    sortOrder,
    setSorting,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudent();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedGender, setSelectedGender] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  const editingStudent = editingId
    ? filteredStudents.find((s) => s.id === editingId) || undefined
    : undefined;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setFilters({ ...filters, searchTerm: value });
  };

  const handleFilterChange = () => {
    setFilters({
      searchTerm: filters.searchTerm,
      department: selectedDepartment || undefined,
      course: selectedCourse || undefined,
      year: selectedYear || undefined,
      status: selectedStatus || undefined,
      gender: selectedGender || undefined,
    });
  };

  React.useEffect(() => {
    handleFilterChange();
  }, [selectedDepartment, selectedCourse, selectedYear, selectedStatus, selectedGender]);

  const handleAddStudent = async (data: StudentFormData) => {
    try {
      await addStudent(data);
      toast.success('Student added successfully!');
      setShowForm(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add student');
    }
  };

  const handleUpdateStudent = async (data: StudentFormData) => {
    if (!editingId) return;
    try {
      await updateStudent(editingId, data);
      toast.success('Student updated successfully!');
      setEditingId(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update student');
    }
  };

  const handleDeleteStudent = async (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      try {
        await deleteStudent(id);
        toast.success('Student deleted successfully!');
      } catch (err) {
        toast.error('Failed to delete student');
      }
    }
  };

  const handleSort = (field: 'name' | 'id' | 'department' | 'year') => {
    const newOrder = sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSorting(field, newOrder);
  };

  const SortButton = ({
    field,
    label,
  }: {
    field: 'name' | 'id' | 'department' | 'year';
    label: string;
  }) => (
    <button
      onClick={() => handleSort(field)}
      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        sortBy === field
          ? 'bg-cyan-500 text-white'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100 hover:bg-slate-300 dark:hover:bg-slate-600'
      }`}
    >
      {label} {sortBy === field && (sortOrder === 'asc' ? '↑' : '↓')}
    </button>
  );

  if (showForm || editingId) {
    return (
      <div className="animate-fade-in">
        <StudentForm
          initialData={editingStudent}
          onSubmit={editingId ? handleUpdateStudent : handleAddStudent}
          onClose={() => {
            setShowForm(false);
            setEditingId(null);
          }}
          isLoading={loading}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Students
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage all students in the system
          </p>
        </div>
        <LiquidButton onClick={() => setShowForm(true)}>
          <Plus className="w-5 h-5 mr-2" />
          Add Student
        </LiquidButton>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg text-red-700 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="card p-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, ID, email, or phone..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="input-field"
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="input-field"
          >
            <option value="">All Courses</option>
            {COURSES.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="input-field"
          >
            <option value="">All Years</option>
            {ACADEMIC_YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="input-field"
          >
            <option value="">All Status</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="input-field"
          >
            <option value="">All Gender</option>
            {GENDER_OPTIONS.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              clearFilters();
              setSearchTerm('');
              setSelectedDepartment('');
              setSelectedCourse('');
              setSelectedYear('');
              setSelectedStatus('');
              setSelectedGender('');
            }}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>

        {/* Sorting and View Mode */}
        <div className="flex justify-between items-center pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex gap-2 flex-wrap">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Sort by:</span>
            <SortButton field="name" label="Name" />
            <SortButton field="id" label="ID" />
            <SortButton field="department" label="Dept" />
            <SortButton field="year" label="Year" />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'table'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'card'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-100'
              }`}
            >
              Card
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-slate-600 dark:text-slate-400">
        Found {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
      </div>

      {/* Students List */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-500 border-t-transparent"></div>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">No students found</p>
          <LiquidButton onClick={() => setShowForm(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Add First Student
          </LiquidButton>
        </div>
      ) : viewMode === 'table' ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-100 dark:bg-slate-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100">
                      {student.fullName}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {student.studentId}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {student.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                      {student.department}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`badge ${
                          student.status === 'Active'
                            ? 'badge-success'
                            : student.status === 'Inactive'
                              ? 'badge-danger'
                              : 'badge-warning'
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm space-x-2">
                      <button
                        onClick={() => navigate(`/students/${student.id}`)}
                        className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingId(student.id)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map((student) => (
            <div key={student.id} className="card p-6 hover:shadow-xl transition-all">
              {student.profileImageUrl && (
                <img
                  src={student.profileImageUrl}
                  alt={student.fullName}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
              )}
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">
                {student.fullName}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                {student.email}
              </p>
              <div className="space-y-2 mb-4 text-sm">
                <p className="text-slate-600 dark:text-slate-400">
                  <strong>ID:</strong> {student.studentId}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  <strong>Dept:</strong> {student.department}
                </p>
              </div>
              <span
                className={`badge ${
                  student.status === 'Active'
                    ? 'badge-success'
                    : student.status === 'Inactive'
                      ? 'badge-danger'
                      : 'badge-warning'
                } mb-4 inline-block`}
              >
                {student.status}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/students/${student.id}`)}
                  className="flex-1 px-3 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-lg hover:bg-cyan-200 dark:hover:bg-cyan-900/50 text-sm font-medium transition-colors"
                >
                  <Eye className="w-4 h-4 inline-block mr-1" />
                  View
                </button>
                <button
                  onClick={() => setEditingId(student.id)}
                  className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 text-sm font-medium transition-colors"
                >
                  <Edit className="w-4 h-4 inline-block mr-1" />
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteStudent(student.id)}
                  className="flex-1 px-3 py-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 text-sm font-medium transition-colors"
                >
                  <Trash2 className="w-4 h-4 inline-block mr-1" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
