import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, BookOpen } from 'lucide-react';
import { useStudent } from '@/context/StudentContext';
import { LiquidButton } from '@/components/ui/liquid-glass-button';

export const StudentDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { students } = useStudent();

  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="space-y-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700">
          <ArrowLeft className="w-5 h-5" />
          Go Back
        </button>
        <div className="card p-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 text-lg">Student not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Students
        </button>
        <LiquidButton onClick={() => navigate(`/students`)}>
          Edit Student
        </LiquidButton>
      </div>

      {/* Student Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            {student.profileImageUrl && (
              <img
                src={student.profileImageUrl}
                alt={student.fullName}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
            )}
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              {student.fullName}
            </h1>
            <p className="text-cyan-600 dark:text-cyan-400 font-semibold mb-4">
              {student.studentId}
            </p>
            <div
              className={`badge ${
                student.status === 'Active'
                  ? 'badge-success'
                  : student.status === 'Inactive'
                    ? 'badge-danger'
                    : 'badge-warning'
              } mb-6`}
            >
              {student.status}
            </div>

            {/* Quick Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-600 dark:text-slate-400">{student.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-600 dark:text-slate-400">{student.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-400" />
                <span className="text-sm text-slate-600 dark:text-slate-400">{student.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Full Name</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.fullName}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Gender</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.gender}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Date of Birth</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {new Date(student.dateOfBirth).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Email</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.email}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Phone</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.phone}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Address</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.address}</p>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Academic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Department</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.department}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Course</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.course}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Academic Year</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.academicYear}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Status</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">{student.status}</p>
              </div>
            </div>
          </div>

          {/* Meta Information */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Record Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Created</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {new Date(student.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Last Updated</p>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {new Date(student.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
