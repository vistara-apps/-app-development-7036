import React, { useState } from 'react';
import Card from './ui/Card';
import FlowChart from './ui/FlowChart';
import FlowTable from './ui/FlowTable';
import ChainSelector from './ui/ChainSelector';
import { GitBranch, TrendingUp, TrendingDown, Activity } from 'lucide-react';

const Flows = () => {
  const [selectedChains, setSelectedChains] = useState(['ethereum', 'arbitrum']);
  const [timeRange, setTimeRange] = useState('24h');

  const flowMetrics = [
    {
      title: 'ETH → ARB',
      value: '$124.5M',
      change: '+15.2%',
      trend: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'ARB → ETH',
      value: '$89.3M',
      change: '-5.8%',
      trend: 'negative',
      icon: TrendingDown,
    },
    {
      title: 'Net Flow',
      value: '$35.2M',
      change: '+22.1%',
      trend: 'positive',
      icon: GitBranch,
    },
    {
      title: 'Bridge Activity',
      value: '1,247',
      change: '+8.4%',
      trend: 'positive',
      icon: Activity,
    },
  ];

  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Cross-Chain Flows
          </h1>
          <p className="text-text-secondary">
            Real-time capital movement across blockchain networks
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="1h">1 Hour</option>
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
          </select>
        </div>
      </div>

      {/* Chain Selector */}
      <ChainSelector 
        selectedChains={selectedChains} 
        setSelectedChains={setSelectedChains} 
      />

      {/* Flow Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {flowMetrics.map((metric, index) => (
          <Card key={index} className="p-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-text-secondary text-sm">{metric.title}</span>
              <metric.icon className="w-4 h-4 text-text-secondary" />
            </div>
            <div className="text-2xl font-semibold text-text-primary mb-1">
              {metric.value}
            </div>
            <div className={`text-sm ${
              metric.trend === 'positive' ? 'text-positive' : 'text-negative'
            }`}>
              {metric.change}
            </div>
          </Card>
        ))}
      </div>

      {/* Flow Visualization */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-lg">
        <div className="xl:col-span-2">
          <FlowChart />
        </div>
        <div>
          <Card className="p-md h-full">
            <h3 className="text-lg font-semibold text-text-primary mb-md">
              Top Bridge Routes
            </h3>
            <div className="space-y-md">
              {[
                { route: 'ETH → ARB', volume: '$124.5M', change: '+15.2%' },
                { route: 'ETH → OP', volume: '$89.3M', change: '+8.7%' },
                { route: 'ETH → BASE', volume: '$67.8M', change: '+12.4%' },
                { route: 'ARB → ETH', volume: '$45.2M', change: '-5.8%' },
                { route: 'POLY → ETH', volume: '$34.1M', change: '+3.2%' },
              ].map((route, index) => (
                <div key={index} className="flex items-center justify-between p-sm bg-surface/50 rounded-md">
                  <div>
                    <div className="font-medium text-text-primary">{route.route}</div>
                    <div className="text-sm text-text-secondary">{route.volume}</div>
                  </div>
                  <div className={`text-sm font-medium ${
                    route.change.startsWith('+') ? 'text-positive' : 'text-negative'
                  }`}>
                    {route.change}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Flow Table */}
      <FlowTable />
    </div>
  );
};

export default Flows;