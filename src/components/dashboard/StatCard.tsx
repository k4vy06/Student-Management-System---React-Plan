import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  description?: string;
  bgColor?: string;
  textColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  bgColor = 'bg-gradient-to-br from-cyan-100 to-blue-100 dark:from-cyan-900/30 dark:to-blue-900/30',
  textColor = 'text-cyan-600 dark:text-cyan-400',
}) => {
  return (
    <div className="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-2">
            {title}
          </p>
          <p className="text-3xl font-bold text-slate-900 dark:text-slate-100">
            {value.toLocaleString()}
          </p>
          {description && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              {description}
            </p>
          )}
        </div>
        <div className={`${bgColor} p-4 rounded-lg`}>
          <Icon className={`w-6 h-6 ${textColor}`} />
        </div>
      </div>
    </div>
  );
};
