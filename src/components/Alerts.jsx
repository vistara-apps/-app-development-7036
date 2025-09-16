import React, { useState } from 'react';
import Card from './ui/Card';
import AlertForm from './ui/AlertForm';
import AlertTable from './ui/AlertTable';
import { Bell, Plus, TrendingUp, AlertTriangle } from 'lucide-react';

const Alerts = () => {
  const [showForm, setShowForm] = useState(false);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      name: 'ETH → ARB High Volume',
      type: 'Flow Threshold',
      condition: 'Volume > $100M',
      status: 'Active',
      triggered: 3,
    },
    {
      id: 2,
      name: 'Uniswap TVL Drop',
      type: 'Protocol Alert',
      condition: 'TVL < $3.5B',
      status: 'Triggered',
      triggered: 1,
    },
    {
      id: 3,
      name: 'Portfolio Risk',
      type: 'Portfolio Alert',
      condition: 'Risk Score > 8.0',
      status: 'Active',
      triggered: 0,
    },
  ]);

  const alertMetrics = [
    {
      title: 'Active Alerts',
      value: '12',
      change: '+3',
      trend: 'positive',
      icon: Bell,
    },
    {
      title: 'Triggered Today',
      value: '8',
      change: '+2',
      trend: 'positive',
      icon: TrendingUp,
    },
    {
      title: 'Critical Alerts',
      value: '2',
      change: '+1',
      trend: 'negative',
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Alert Management
          </h1>
          <p className="text-text-secondary">
            Stay informed with customizable alerts for flows, protocols, and portfolio changes
          </p>
        </div>
        
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Alert Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
        {alertMetrics.map((metric, index) => (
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

      {/* Recent Triggers */}
      <Card className="p-md">
        <h3 className="text-lg font-semibold text-text-primary mb-md">Recent Triggers</h3>
        <div className="space-y-sm">
          {[
            {
              time: '2 minutes ago',
              alert: 'ETH → ARB High Volume',
              message: 'Volume exceeded $100M threshold',
              severity: 'info',
            },
            {
              time: '15 minutes ago',
              alert: 'Uniswap TVL Drop',
              message: 'TVL dropped below $3.5B',
              severity: 'warning',
            },
            {
              time: '1 hour ago',
              alert: 'Portfolio Risk Increase',
              message: 'Risk score increased to 7.8/10',
              severity: 'error',
            },
          ].map((trigger, index) => (
            <div key={index} className="flex items-center justify-between p-sm bg-surface/50 rounded-md">
              <div className="flex items-center space-x-sm">
                <div className={`w-2 h-2 rounded-full ${
                  trigger.severity === 'info' ? 'bg-primary' :
                  trigger.severity === 'warning' ? 'bg-yellow-500' :
                  'bg-negative'
                }`} />
                <div>
                  <div className="font-medium text-text-primary">{trigger.alert}</div>
                  <div className="text-sm text-text-secondary">{trigger.message}</div>
                </div>
              </div>
              <div className="text-sm text-text-secondary">{trigger.time}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Alert Table */}
      <AlertTable alerts={alerts} setAlerts={setAlerts} />

      {/* Alert Form Modal */}
      {showForm && (
        <AlertForm 
          onClose={() => setShowForm(false)} 
          onSave={(newAlert) => {
            setAlerts([...alerts, { ...newAlert, id: alerts.length + 1, triggered: 0 }]);
            setShowForm(false);
          }}
        />
      )}
    </div>
  );
};

export default Alerts;