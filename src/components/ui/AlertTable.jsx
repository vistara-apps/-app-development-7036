import React from 'react';
import Card from './Card';
import { Edit, Trash2, Power, PowerOff } from 'lucide-react';

const AlertTable = ({ alerts, setAlerts }) => {
  const toggleAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id 
        ? { ...alert, status: alert.status === 'Active' ? 'Paused' : 'Active' }
        : alert
    ));
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Your Alerts
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-surface">
              <th className="text-left py-2 text-text-secondary font-medium">Name</th>
              <th className="text-left py-2 text-text-secondary font-medium">Type</th>
              <th className="text-left py-2 text-text-secondary font-medium">Condition</th>
              <th className="text-left py-2 text-text-secondary font-medium">Status</th>
              <th className="text-left py-2 text-text-secondary font-medium">Triggered</th>
              <th className="text-left py-2 text-text-secondary font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id} className="border-b border-surface/50 hover:bg-surface/30">
                <td className="py-3 text-text-primary font-medium">{alert.name}</td>
                <td className="py-3 text-text-primary">{alert.type}</td>
                <td className="py-3 text-text-secondary">{alert.condition}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    alert.status === 'Active' ? 'bg-positive/20 text-positive' :
                    alert.status === 'Triggered' ? 'bg-yellow-500/20 text-yellow-500' :
                    'bg-surface text-text-secondary'
                  }`}>
                    {alert.status}
                  </span>
                </td>
                <td className="py-3 text-text-primary">{alert.triggered}</td>
                <td className="py-3">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleAlert(alert.id)}
                      className="p-1 text-text-secondary hover:text-text-primary"
                      title={alert.status === 'Active' ? 'Pause Alert' : 'Resume Alert'}
                    >
                      {alert.status === 'Active' ? 
                        <Power className="w-4 h-4" /> : 
                        <PowerOff className="w-4 h-4" />
                      }
                    </button>
                    <button
                      className="p-1 text-text-secondary hover:text-text-primary"
                      title="Edit Alert"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-1 text-text-secondary hover:text-negative"
                      title="Delete Alert"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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

export default AlertTable;