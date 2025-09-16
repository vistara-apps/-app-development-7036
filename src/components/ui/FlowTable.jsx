import React from 'react';
import Card from './Card';

const FlowTable = () => {
  const flows = [
    {
      time: '14:23:15',
      from: 'Ethereum',
      to: 'Arbitrum',
      asset: 'ETH',
      amount: '1,245.67',
      value: '$2.1M',
      bridge: 'Arbitrum Bridge',
      status: 'Completed',
    },
    {
      time: '14:22:48',
      from: 'Arbitrum',
      to: 'Ethereum',
      asset: 'USDC',
      amount: '500,000',
      value: '$500K',
      bridge: 'Arbitrum Bridge',
      status: 'Pending',
    },
    {
      time: '14:21:32',
      from: 'Ethereum',
      to: 'Optimism',
      asset: 'ETH',
      amount: '892.34',
      value: '$1.5M',
      bridge: 'Optimism Bridge',
      status: 'Completed',
    },
    {
      time: '14:20:15',
      from: 'Polygon',
      to: 'Ethereum',
      asset: 'MATIC',
      amount: '45,000',
      value: '$32K',
      bridge: 'Polygon PoS',
      status: 'Completed',
    },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Recent Cross-Chain Transactions
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface">
              <th className="text-left py-2 text-text-secondary font-medium">Time</th>
              <th className="text-left py-2 text-text-secondary font-medium">Route</th>
              <th className="text-left py-2 text-text-secondary font-medium">Asset</th>
              <th className="text-left py-2 text-text-secondary font-medium">Amount</th>
              <th className="text-left py-2 text-text-secondary font-medium">Value</th>
              <th className="text-left py-2 text-text-secondary font-medium">Bridge</th>
              <th className="text-left py-2 text-text-secondary font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {flows.map((flow, index) => (
              <tr key={index} className="border-b border-surface/50 hover:bg-surface/30">
                <td className="py-3 text-text-primary">{flow.time}</td>
                <td className="py-3 text-text-primary">
                  {flow.from} → {flow.to}
                </td>
                <td className="py-3 text-text-primary">{flow.asset}</td>
                <td className="py-3 text-text-primary">{flow.amount}</td>
                <td className="py-3 text-text-primary">{flow.value}</td>
                <td className="py-3 text-text-primary">{flow.bridge}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    flow.status === 'Completed' ? 'bg-positive/20 text-positive' :
                    flow.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-500' :
                    'bg-negative/20 text-negative'
                  }`}>
                    {flow.status}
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

export default FlowTable;