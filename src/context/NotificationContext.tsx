import React, { createContext, useContext, useMemo } from 'react';
import type { Student } from '@/types';

export interface AlertConfig {
  hasActiveAlerts: boolean;  // Critical alerts (e.g., inactive students)
  hasUpcomingReminders: boolean;  // Upcoming events (e.g., graduated students)
  alertCount: number;  // Total number of alerts
  reminderCount: number;  // Total number of reminders
  alertTypes: {
    inactiveStudents: number;
    graduatedStudents: number;
    newStudents: number;  // Added in last 7 days
  };
}

interface NotificationContextType {
  alerts: AlertConfig;
  updateAlertsFromStudents: (students: Student[]) => void;
  dismissAlert: (type: keyof AlertConfig['alertTypes']) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dismissedAlerts, setDismissedAlerts] = React.useState<Set<keyof AlertConfig['alertTypes']>>(new Set());
  const [students, setStudents] = React.useState<Student[]>([]);

  const alerts = useMemo<AlertConfig>(() => {
    const inactiveStudents = students.filter(s => s.status === 'Inactive').length;
    const graduatedStudents = students.filter(s => s.status === 'Graduated').length;
    
    // Calculate new students (added in last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const newStudents = students.filter(s => {
      const createdDate = new Date(s.createdAt);
      return createdDate > sevenDaysAgo;
    }).length;

    const alertTypes = {
      inactiveStudents: dismissedAlerts.has('inactiveStudents') ? 0 : inactiveStudents,
      graduatedStudents: dismissedAlerts.has('graduatedStudents') ? 0 : graduatedStudents,
      newStudents: dismissedAlerts.has('newStudents') ? 0 : newStudents,
    };

    const alertCount = alertTypes.inactiveStudents + alertTypes.graduatedStudents;
    const reminderCount = alertTypes.newStudents;
    const hasActiveAlerts = alertCount > 0;
    const hasUpcomingReminders = reminderCount > 0;

    return {
      hasActiveAlerts,
      hasUpcomingReminders,
      alertCount,
      reminderCount,
      alertTypes,
    };
  }, [students, dismissedAlerts]);

  const updateAlertsFromStudents = React.useCallback((newStudents: Student[]) => {
    setStudents(newStudents);
  }, []);

  const dismissAlert = React.useCallback((type: keyof AlertConfig['alertTypes']) => {
    setDismissedAlerts(prev => new Set([...prev, type]));
  }, []);

  return (
    <NotificationContext.Provider value={{ alerts, updateAlertsFromStudents, dismissAlert }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};
