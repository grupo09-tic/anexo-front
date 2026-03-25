import React from 'react';
import { Icon } from '@front-end/ui'; 

interface MetricCardProps {
  label: string;
  value: number;
  icon: React.ComponentProps<typeof Icon>['icon']; 
  color: 'blue' | 'green' | 'purple' | 'red' | 'yellow' | 'gray';
  loading?: boolean;
}

const colorStyles = {
  blue: { bar: 'bg-blue-500', bg: 'bg-blue-100', text: 'text-blue-600' },
  green: { bar: 'bg-green-500', bg: 'bg-green-100', text: 'text-green-600' },
  purple: { bar: 'bg-purple-500', bg: 'bg-purple-100', text: 'text-purple-600' },
  red: { bar: 'bg-red-500', bg: 'bg-red-100', text: 'text-red-600' },
  yellow: { bar: 'bg-yellow-500', bg: 'bg-yellow-100', text: 'text-yellow-600' },
  gray: { bar: 'bg-gray-500', bg: 'bg-gray-100', text: 'text-gray-600' },
};

export const MetricCard = ({ 
  label, 
  value, 
  icon, 
  color, 
  loading = false 
}: MetricCardProps) => {
  
  const styles = colorStyles[color] || colorStyles.gray;

  return (
    <div className="relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      
      <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${styles.bar}`} />

      <div className="flex items-center p-6 pl-8 h-full">
        
        <div className={`${styles.bg} p-3 rounded-full mr-4 ${styles.text}`}>
          <Icon icon={icon} className="h-6 w-6" />
        </div>
        
        <div>
          <p className="text-xs text-gray-400 uppercase font-bold">{label}</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {loading ? '...' : value}
          </h3>
        </div>
        
      </div>
    </div>
  );
};