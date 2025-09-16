import React from 'react';
import Card from './Card';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const RecentSignals = () => {
  const signals = [
    {
      time: '2 min ago',
      type: 'Entry',
      asset: 'ETH',
      action: 'Long',
      confidence: 0.85,
      reason: 'Strong inflow from Arbitrum bridges',
      icon: TrendingUp,
      color: 'text-positive',
    },
    {
      time: '15 min ago',
      type: 'Exit',
      asset: 'ARB',
      action: 'Reduce',
      confidence: 0.72,
      reason: 'Decreasing TVL in major protocols',
      icon: TrendingDown,
      color: 'text-negative',
    },
    {
      time: '1 hour ago',
      type: 'Alert',
      asset: 'MATIC',
      action: 'Monitor',
      confidence: 0.68,
      reason: 'Unusual bridge activity detected',
      icon: AlertCircle,
      color: 'text-yellow-500',
    },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Recent AI Strategy Signals
      </h3>
      <div className="space-y-sm">
        {signals.map((signal, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between p-sm bg-surface/50 rounded-md hover:bg-surface/80 transition-colors"
          >
            <div className="flex items-center space-x-sm flex-1">
              <div className={`p-2 rounded-lg bg-surface ${signal.color}`}>
                <signal.icon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-text-primary">
                    {signal.type}: {signal.asset}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    signal.action === 'Long' ? 'bg-positive/20 text-positive' :
                    signal.action === 'Reduce' ? 'bg-negative/20 text-negative' :
                    'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {signal.action}
                  </span>
                </div>
                <div className="text-sm text-text-secondary">{signal.reason}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-text-secondary">{signal.time}</div>
              <div className="text-sm font-medium text-text-primary">
                {Math.round(signal.confidence * 100)}% conf.
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentSignals;