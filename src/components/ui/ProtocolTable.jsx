import React from 'react';
import Card from './Card';

const ProtocolTable = ({ category, sortBy }) => {
  const protocols = [
    {
      name: 'Uniswap V3',
      category: 'DEX',
      chain: 'Ethereum',
      tvl: '$4.2B',
      change24h: '+2.3%',
      volume24h: '$1.2B',
      risk: 'Low',
      trend: 'up',
    },
    {
      name: 'Aave',
      category: 'Lending',
      chain: 'Ethereum',
      tvl: '$3.8B',
      change24h: '+1.8%',
      volume24h: '$450M',
      risk: 'Low',
      trend: 'up',
    },
    {
      name: 'Compound',
      category: 'Lending',
      chain: 'Ethereum',
      tvl: '$2.1B',
      change24h: '-0.5%',
      volume24h: '$320M',
      risk: 'Medium',
      trend: 'down',
    },
    {
      name: 'Arbitrum Bridge',
      category: 'Bridge',
      chain: 'Arbitrum',
      tvl: '$1.9B',
      change24h: '+5.2%',
      volume24h: '$890M',
      risk: 'Low',
      trend: 'up',
    },
    {
      name: 'Optimism Bridge',
      category: 'Bridge',
      chain: 'Optimism',
      tvl: '$1.4B',
      change24h: '+3.1%',
      volume24h: '$650M',
      risk: 'Low',
      trend: 'up',
    },
  ];

  const filteredProtocols = category === 'all' 
    ? protocols 
    : protocols.filter(p => p.category.toLowerCase() === category);

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Protocol Overview
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface">
              <th className="text-left py-2 text-text-secondary font-medium">Protocol</th>
              <th className="text-left py-2 text-text-secondary font-medium">Category</th>
              <th className="text-left py-2 text-text-secondary font-medium">Chain</th>
              <th className="text-left py-2 text-text-secondary font-medium">TVL</th>
              <th className="text-left py-2 text-text-secondary font-medium">24h Change</th>
              <th className="text-left py-2 text-text-secondary font-medium">Volume</th>
              <th className="text-left py-2 text-text-secondary font-medium">Risk</th>
            </tr>
          </thead>
          <tbody>
            {filteredProtocols.map((protocol, index) => (
              <tr key={index} className="border-b border-surface/50 hover:bg-surface/30">
                <td className="py-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">
                        {protocol.name.charAt(0)}
                      </span>
                    </div>
                    <span className="text-text-primary font-medium">{protocol.name}</span>
                  </div>
                </td>
                <td className="py-3 text-text-primary">{protocol.category}</td>
                <td className="py-3 text-text-primary">{protocol.chain}</td>
                <td className="py-3 text-text-primary font-medium">{protocol.tvl}</td>
                <td className="py-3">
                  <span className={`font-medium ${
                    protocol.change24h.startsWith('+') ? 'text-positive' : 'text-negative'
                  }`}>
                    {protocol.change24h}
                  </span>
                </td>
                <td className="py-3 text-text-primary">{protocol.volume24h}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    protocol.risk === 'Low' ? 'bg-positive/20 text-positive' :
                    protocol.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' :
                    'bg-negative/20 text-negative'
                  }`}>
                    {protocol.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ProtocolTable;