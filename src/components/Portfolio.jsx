import React, { useState } from 'react';
import Card from './ui/Card';
import PortfolioChart from './ui/PortfolioChart';
import PositionTable from './ui/PositionTable';
import { Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Portfolio = () => {
  const [connectedWallets, setConnectedWallets] = useState([
    { address: '0x1234...5678', name: 'Main Wallet', balance: '$45,280' },
  ]);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const portfolioMetrics = [
    {
      title: 'Total Portfolio Value',
      value: '$45,280',
      change: '+12.5%',
      trend: 'positive',
      icon: DollarSign,
    },
    {
      title: 'Cross-Chain PnL',
      value: '+$2,340',
      change: '+5.8%',
      trend: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Active Positions',
      value: '12',
      change: '+2',
      trend: 'positive',
      icon: Wallet,
    },
    {
      title: 'Risk Score',
      value: '6.8/10',
      change: '-0.3',
      trend: 'negative',
      icon: TrendingDown,
    },
  ];

  const handleUpgrade = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (!paid) {
    return (
      <div className="space-y-lg">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Portfolio Correlation
          </h1>
          <p className="text-text-secondary">
            Connect your wallets to analyze how cross-chain flows impact your portfolio
          </p>
        </div>

        <Card className="p-lg text-center">
          <Wallet className="w-16 h-16 text-primary mx-auto mb-md" />
          <h3 className="text-xl font-semibold text-text-primary mb-sm">
            Premium Portfolio Analysis
          </h3>
          <p className="text-text-secondary mb-lg max-w-md mx-auto">
            Unlock advanced portfolio correlation features, risk analysis, and personalized insights.
          </p>
          <button
            onClick={handleUpgrade}
            className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Upgrade to Pro - $0.001
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Portfolio Correlation
          </h1>
          <p className="text-text-secondary">
            Analyze how cross-chain flows impact your portfolio performance
          </p>
        </div>
        
        <button className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors">
          Add Wallet
        </button>
      </div>

      {/* Connected Wallets */}
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-md">Connected Wallets</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          {connectedWallets.map((wallet, index) => (
            <Card key={index} className="p-md">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-text-primary">{wallet.name}</span>
                <Wallet className="w-4 h-4 text-text-secondary" />
              </div>
              <div className="text-sm text-text-secondary mb-1">{wallet.address}</div>
              <div className="text-xl font-semibold text-text-primary">{wallet.balance}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Portfolio Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {portfolioMetrics.map((metric, index) => (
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

      {/* Portfolio Chart and Analysis */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-lg">
        <div className="xl:col-span-2">
          <PortfolioChart />
        </div>
        <div>
          <Card className="p-md h-full">
            <h3 className="text-lg font-semibold text-text-primary mb-md">
              Flow Impact Analysis
            </h3>
            <div className="space-y-md">
              {[
                { flow: 'ETH → ARB', impact: '+$1,240', correlation: '0.85' },
                { flow: 'ARB → ETH', impact: '-$320', correlation: '0.72' },
                { flow: 'ETH → OP', impact: '+$180', correlation: '0.45' },
                { flow: 'POLY → ETH', impact: '+$90', correlation: '0.23' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-sm bg-surface/50 rounded-md">
                  <div>
                    <div className="font-medium text-text-primary">{item.flow}</div>
                    <div className="text-sm text-text-secondary">Correlation: {item.correlation}</div>
                  </div>
                  <div className={`text-sm font-medium ${
                    item.impact.startsWith('+') ? 'text-positive' : 'text-negative'
                  }`}>
                    {item.impact}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Position Table */}
      <PositionTable />
    </div>
  );
};

export default Portfolio;