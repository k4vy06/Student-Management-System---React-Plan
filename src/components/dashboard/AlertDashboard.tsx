import React, { Suspense, lazy, useMemo } from 'react';
import { AlertCircle, CheckCircle2, Bell } from 'lucide-react';
import { useNotifications } from '@/context/NotificationContext';

// Lazy load the shader component to reduce initial bundle size
const InteractiveWaveShader = lazy(() => import('@/components/ui/flowing-waves-shader'));

interface AlertDashboardProps {
  showShader?: boolean;
  compact?: boolean;
}

/**
 * AlertDashboard Component
 * 
 * Integrates the WebGL shader visualization with real-time alert management.
 * Shows visual indicators based on active alerts and upcoming reminders.
 * 
 * Features:
 * - Lazy-loaded shader for better performance
 * - Real-time alert state visualization
 * - Alert dismissal capability
 * - Responsive design
 */
export const AlertDashboard: React.FC<AlertDashboardProps> = ({ 
  showShader = true, 
  compact = false 
}) => {
  const { alerts, dismissAlert } = useNotifications();

  const alertDetails = useMemo(() => {
    const details = [];
    
    if (alerts.alertTypes.inactiveStudents > 0) {
      details.push({
        id: 'inactiveStudents',
        type: 'error' as const,
        icon: AlertCircle,
        title: 'Inactive Students',
        count: alerts.alertTypes.inactiveStudents,
        description: 'Students who need attention',
        color: 'text-red-600 dark:text-red-400',
        bgColor: 'bg-red-50 dark:bg-red-900/20',
      });
    }

    if (alerts.alertTypes.graduatedStudents > 0) {
      details.push({
        id: 'graduatedStudents',
        type: 'warning' as const,
        icon: Bell,
        title: 'Graduated Students',
        count: alerts.alertTypes.graduatedStudents,
        description: 'Successfully graduated',
        color: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      });
    }

    if (alerts.alertTypes.newStudents > 0) {
      details.push({
        id: 'newStudents',
        type: 'info' as const,
        icon: CheckCircle2,
        title: 'New Students',
        count: alerts.alertTypes.newStudents,
        description: 'Joined in the last 7 days',
        color: 'text-emerald-600 dark:text-emerald-400',
        bgColor: 'bg-emerald-50 dark:bg-emerald-900/20',
      });
    }

    return details;
  }, [alerts]);

  if (compact) {
    // Compact view - just show the alerts
    return (
      <div className="space-y-2">
        {alertDetails.map(detail => {
          const Icon = detail.icon;
          return (
            <div 
              key={detail.id}
              className={`${detail.bgColor} p-3 rounded-lg flex items-center justify-between`}
            >
              <div className="flex items-center gap-2">
                <Icon className={`w-5 h-5 ${detail.color}`} />
                <div className="flex-1">
                  <p className={`font-medium ${detail.color}`}>
                    {detail.title} ({detail.count})
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {detail.description}
                  </p>
                </div>
              </div>
              <button
                onClick={() => dismissAlert(detail.id as any)}
                className="text-xs font-semibold px-2 py-1 rounded hover:bg-black/10 transition-colors"
              >
                Dismiss
              </button>
            </div>
          );
        })}
        {alertDetails.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-3">
            No active alerts
          </p>
        )}
      </div>
    );
  }

  // Full view with shader
  return (
    <div className="space-y-6">
      {/* Shader Visualization */}
      {showShader && (
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 p-6 min-h-[300px] relative shadow-2xl">
          <Suspense fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin mx-auto mb-3" />
                <p className="text-slate-400 text-sm">Loading visualization...</p>
              </div>
            </div>
          }>
            <InteractiveWaveShader />
          </Suspense>
        </div>
      )}

      {/* Alert Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alertDetails.length > 0 ? (
          alertDetails.map(detail => {
            const Icon = detail.icon;
            return (
              <div 
                key={detail.id}
                className={`${detail.bgColor} p-4 rounded-xl border border-current/10`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Icon className={`w-6 h-6 ${detail.color} mt-1 flex-shrink-0`} />
                    <div>
                      <h3 className={`font-semibold ${detail.color}`}>
                        {detail.title}
                      </h3>
                      <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                        {detail.count}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {detail.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(detail.id as any)}
                    className={`text-xs font-semibold px-2 py-1 rounded hover:bg-black/10 transition-colors whitespace-nowrap ml-2`}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 text-center py-8">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400 font-medium">
              All systems operational
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
              No active alerts or reminders
            </p>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="card p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 border border-cyan-200 dark:border-cyan-800/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Alert Status</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              {alerts.alertCount} Active • {alerts.reminderCount} Reminders
            </p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-cyan-200 dark:border-cyan-700">
              <div className={`w-3 h-3 rounded-full ${alerts.hasActiveAlerts ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {alerts.hasActiveAlerts ? 'Alerts' : 'Healthy'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertDashboard;
