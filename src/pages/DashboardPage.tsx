import React, { useMemo, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import { StudentCharts } from '@/components/charts/StudentCharts';
import { AlertDashboard } from '@/components/dashboard/AlertDashboard';
import { useStudent } from '@/context/StudentContext';
import { useNotifications } from '@/context/NotificationContext';
import { Scene3D } from '@/components/dashboard/Scene3D';

export const DashboardPage: React.FC = () => {
  const { students } = useStudent();
  const { updateAlertsFromStudents } = useNotifications();

  // Update notification alerts whenever students change
  useEffect(() => {
    updateAlertsFromStudents(students);
  }, [students, updateAlertsFromStudents]);

  const stats = useMemo(() => {
    const active = students.filter((s) => s.status === 'Active').length;
    const inactive = students.filter((s) => s.status === 'Inactive').length;
    const graduated = students.filter((s) => s.status === 'Graduated').length;

    return {
      total: students.length,
      active,
      inactive,
      graduated,
    };
  }, [students]);

  return (
    <div className="space-y-8 animate-fade-in relative z-10">
      {/* Page Header */}
      <div className="mb-4">
        <h1 className="text-4xl font-bold text-blue-900 dark:text-blue-100 mb-2">
          SBJITMR Student Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Welcome to the official S. B. Jain Institute of Technology, Management & Research (SBJITMR) student management portal.
          <br />
          <strong>Department:</strong> Computer Science & Engineering (CSE) | <strong>Year:</strong> Third Year | <strong>Section:</strong> A
        </p>
      </div>

      {/* 3D Scene Stats */}
      <Scene3D stats={stats} />

      {/* Alert Dashboard with Shader Visualization */}
      <AlertDashboard showShader={true} compact={false} />

      {/* Charts */}
      <StudentCharts students={students} />

      {/* Recent Activity Summary */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Quick Insights
          </h3>
          <TrendingUp className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white/10 dark:bg-slate-700/50 backdrop-blur-lg rounded-lg border border-white/20 hover:scale-105 transition-transform duration-300">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Enrollment Rate</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}%
            </p>
          </div>
          <div className="p-4 bg-white/10 dark:bg-slate-700/50 backdrop-blur-lg rounded-lg border border-white/20 hover:scale-105 transition-transform duration-300">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Average per Status</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {stats.total > 0 ? Math.round(stats.total / 3) : 0}
            </p>
          </div>
          <div className="p-4 bg-white/10 dark:bg-slate-700/50 backdrop-blur-lg rounded-lg border border-white/20 hover:scale-105 transition-transform duration-300">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total Records</p>
            <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {students.length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
