import React from 'react';
import Card from './Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

const TopProtocols = () => {
  const protocols = [
    { name: 'Uniswap V3', tvl: '$4.2B', change: '+2.3%', trend: 'up' },
    { name: 'Aave', tvl: '$3.8B', change: '+1.8%', trend: 'up' },
    { name: 'Compound', tvl: '$2.1B', change: '-0.5%', trend: 'down' },
    { name: 'Arbitrum Bridge', tvl: '$1.9B', change: '+5.2%', trend: 'up' },
    { name: 'Optimism Bridge', tvl: '$1.4B', change: '+3.1%', trend: 'up' },
    { name: 'Polygon Bridge', tvl: '$1.2B', change: '-1.2%', trend: 'down' },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Top Protocols by TVL
      </h3>
      <div className="space-y-sm">
        {protocols.map((protocol, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between p-sm bg-surface/50 rounded-md hover:bg-surface/80 transition-colors"
          >
            <div className="flex items-center space-x-sm">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-xs font-semibold text-primary">
                  {protocol.name.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-medium text-text-primary">{protocol.name}</div>
                <div className="text-sm text-text-secondary">{protocol.tvl}</div>
              </div>
            </div>
            <div className="flex items-center space-x-xs">
              <span className={`text-sm font-medium ${
                protocol.trend === 'up' ? 'text-positive' : 'text-negative'
              }`}>
                {protocol.change}
              </span>
              {protocol.trend === 'up' ? 
                <TrendingUp className="w-4 h-4 text-positive" /> :
                <TrendingDown className="w-4 h-4 text-negative" />
              }
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TopProtocols;