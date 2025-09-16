import React from 'react';
import Card from './Card';

const MetricCard = ({ title, value, change, trend, icon: Icon }) => {
  return (
    <Card className="p-md hover:bg-surface/80 cursor-pointer">
      <div className="flex items-center justify-between mb-2">
        <span className="text-text-secondary text-sm">{title}</span>
        <Icon className="w-4 h-4 text-text-secondary" />
      </div>
      <div className="text-2xl font-semibold text-text-primary mb-1">
        {value}
      </div>
      <div className={`text-sm font-medium ${
        trend === 'positive' ? 'text-positive' : 'text-negative'
      }`}>
        {change}
      </div>
    </Card>
  );
};

export default MetricCard;