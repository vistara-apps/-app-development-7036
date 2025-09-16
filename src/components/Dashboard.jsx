import React from 'react';
import MetricCard from './ui/MetricCard';
import FlowChart from './ui/FlowChart';
import TopProtocols from './ui/TopProtocols';
import RecentSignals from './ui/RecentSignals';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Cross-Chain Volume',
      value: '$2.4B',
      change: '+12.5%',
      trend: 'positive',
      icon: DollarSign,
    },
    {
      title: 'Net Flow (24h)',
      value: '$45.2M',
      change: '+8.3%',
      trend: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Active Bridges',
      value: '23',
      change: '+2',
      trend: 'positive',
      icon: Activity,
    },
    {
      title: 'Arbitrage Opportunities',
      value: '7',
      change: '-3',
      trend: 'negative',
      icon: TrendingDown,
    },
  ];

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-3xl font-semibold text-text-primary mb-2">
          Cross-Chain Intelligence Dashboard
        </h1>
        <p className="text-text-secondary">
          Real-time insights into cross-chain capital flows and DeFi opportunities
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <FlowChart />
        <TopProtocols />
      </div>

      {/* Recent Signals */}
      <RecentSignals />
    </div>
  );
};

export default Dashboard;