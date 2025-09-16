import React, { useState } from 'react';
import Card from './ui/Card';
import ProtocolTable from './ui/ProtocolTable';
import TVLChart from './ui/TVLChart';
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';

const Protocols = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('tvl');

  const protocolMetrics = [
    {
      title: 'Total TVL',
      value: '$45.2B',
      change: '+5.8%',
      trend: 'positive',
      icon: DollarSign,
    },
    {
      title: 'Active Protocols',
      value: '247',
      change: '+12',
      trend: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Daily Users',
      value: '156K',
      change: '+8.3%',
      trend: 'positive',
      icon: Users,
    },
    {
      title: 'At Risk TVL',
      value: '$2.1B',
      change: '-15.2%',
      trend: 'negative',
      icon: TrendingDown,
    },
  ];

  const categories = [
    { value: 'all', label: 'All Protocols' },
    { value: 'dex', label: 'DEXs' },
    { value: 'lending', label: 'Lending' },
    { value: 'bridge', label: 'Bridges' },
    { value: 'yield', label: 'Yield Farming' },
    { value: 'derivatives', label: 'Derivatives' },
  ];

  const topProtocols = [
    { name: 'Uniswap V3', tvl: '$4.2B', change: '+2.3%', category: 'DEX', risk: 'Low' },
    { name: 'Aave', tvl: '$3.8B', change: '+1.8%', category: 'Lending', risk: 'Low' },
    { name: 'Compound', tvl: '$2.1B', change: '-0.5%', category: 'Lending', risk: 'Medium' },
    { name: 'Arbitrum Bridge', tvl: '$1.9B', change: '+5.2%', category: 'Bridge', risk: 'Low' },
    { name: 'Optimism Bridge', tvl: '$1.4B', change: '+3.1%', category: 'Bridge', risk: 'Low' },
  ];

  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Protocol Analysis
          </h1>
          <p className="text-text-secondary">
            Deep-dive into DeFi protocols and bridge performance
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {categories.map((cat) => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="tvl">Sort by TVL</option>
            <option value="change">Sort by Change</option>
            <option value="risk">Sort by Risk</option>
          </select>
        </div>
      </div>

      {/* Protocol Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {protocolMetrics.map((metric, index) => (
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

      {/* TVL Chart and Top Protocols */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-lg">
        <div className="xl:col-span-2">
          <TVLChart />
        </div>
        <div>
          <Card className="p-md h-full">
            <h3 className="text-lg font-semibold text-text-primary mb-md">
              Top Protocols by TVL
            </h3>
            <div className="space-y-md">
              {topProtocols.map((protocol, index) => (
                <div key={index} className="flex items-center justify-between p-sm bg-surface/50 rounded-md">
                  <div className="flex-1">
                    <div className="font-medium text-text-primary">{protocol.name}</div>
                    <div className="text-sm text-text-secondary">{protocol.category}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-text-primary">{protocol.tvl}</div>
                    <div className={`text-sm ${
                      protocol.change.startsWith('+') ? 'text-positive' : 'text-negative'
                    }`}>
                      {protocol.change}
                    </div>
                  </div>
                  <div className="ml-2">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      protocol.risk === 'Low' ? 'bg-positive/20 text-positive' :
                      protocol.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-negative/20 text-negative'
                    }`}>
                      {protocol.risk}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Protocol Table */}
      <ProtocolTable category={selectedCategory} sortBy={sortBy} />
    </div>
  );
};

export default Protocols;