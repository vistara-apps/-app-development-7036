import React from 'react';
import Card from './Card';

const PositionTable = () => {
  const positions = [
    {
      asset: 'ETH',
      chain: 'Ethereum',
      balance: '12.45',
      value: '$21,234',
      pnl: '+$2,340',
      allocation: '47.2%',
      correlation: '0.85',
    },
    {
      asset: 'ARB',
      chain: 'Arbitrum',
      balance: '2,450',
      value: '$3,675',
      pnl: '+$420',
      allocation: '8.1%',
      correlation: '0.72',
    },
    {
      asset: 'OP',
      chain: 'Optimism',
      balance: '890',
      value: '$2,134',
      pnl: '-$180',
      allocation: '4.7%',
      correlation: '0.45',
    },
    {
      asset: 'MATIC',
      chain: 'Polygon',
      balance: '5,600',
      value: '$4,480',
      pnl: '+$320',
      allocation: '9.9%',
      correlation: '0.23',
    },
    {
      asset: 'USDC',
      chain: 'Base',
      balance: '13,457',
      value: '$13,457',
      pnl: '+$57',
      allocation: '30.1%',
      correlation: '0.12',
    },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Portfolio Positions
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface">
              <th className="text-left py-2 text-text-secondary font-medium">Asset</th>
              <th className="text-left py-2 text-text-secondary font-medium">Chain</th>
              <th className="text-left py-2 text-text-secondary font-medium">Balance</th>
              <th className="text-left py-2 text-text-secondary font-medium">Value</th>
              <th className="text-left py-2 text-text-secondary font-medium">PnL</th>
              <th className="text-left py-2 text-text-secondary font-medium">Allocation</th>
              <th className="text-left py-2 text-text-secondary font-medium">Flow Correlation</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position, index) => (
              <tr key={index} className="border-b border-surface/50 hover:bg-surface/30">
                <td className="py-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">
                        {position.asset}
                      </span>
                    </div>
                    <span className="text-text-primary font-medium">{position.asset}</span>
                  </div>
                </td>
                <td className="py-3 text-text-primary">{position.chain}</td>
                <td className="py-3 text-text-primary">{position.balance}</td>
                <td className="py-3 text-text-primary font-medium">{position.value}</td>
                <td className="py-3">
                  <span className={`font-medium ${
                    position.pnl.startsWith('+') ? 'text-positive' : 'text-negative'
                  }`}>
                    {position.pnl}
                  </span>
                </td>
                <td className="py-3 text-text-primary">{position.allocation}</td>
                <td className="py-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-text-primary">{position.correlation}</span>
                    <div className="w-16 bg-surface rounded-full h-1">
                      <div 
                        className="bg-primary h-1 rounded-full" 
                        style={{ width: `${parseFloat(position.correlation) * 100}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default PositionTable;