import React from 'react';
import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import type { Student } from '@/types';

const COLORS = ['#06b6d4', '#0284c7', '#0369a1', '#075985', '#0c3d66', '#7dd3fc', '#38bdf8'];

interface ChartsProps {
  students: Student[];
}

export const StudentCharts: React.FC<ChartsProps> = ({ students }) => {
  // Department distribution
  const departmentData = React.useMemo(() => {
    const dept: Record<string, number> = {};
    students.forEach((student) => {
      dept[student.department] = (dept[student.department] || 0) + 1;
    });
    return Object.entries(dept).map(([name, value]) => ({ name, value }));
  }, [students]);

  // Gender distribution
  const genderData = React.useMemo(() => {
    const gender: Record<string, number> = {};
    students.forEach((student) => {
      gender[student.gender] = (gender[student.gender] || 0) + 1;
    });
    return Object.entries(gender).map(([name, value]) => ({ name, value }));
  }, [students]);

  // Status distribution
  const statusData = React.useMemo(() => {
    const status: Record<string, number> = {};
    students.forEach((student) => {
      status[student.status] = (status[student.status] || 0) + 1;
    });
    return Object.entries(status).map(([name, value]) => ({ name, value }));
  }, [students]);

  // Year distribution
  const yearData = React.useMemo(() => {
    const year: Record<string, number> = {};
    students.forEach((student) => {
      year[student.academicYear] = (year[student.academicYear] || 0) + 1;
    });
    return Object.entries(year)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, value]) => ({ name, value }));
  }, [students]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Department Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-slate-100">
          Students by Department
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="value" fill="#06b6d4" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Gender Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-slate-100">
          Gender Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={genderData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name} (${value})`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {genderData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Status Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-slate-100">
          Student Status
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={statusData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
            <Bar dataKey="value" fill="#0284c7" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Year Distribution */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4 text-slate-900 dark:text-slate-100">
          Students by Year
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={yearData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#06b6d4"
              strokeWidth={3}
              dot={{ fill: '#06b6d4', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
