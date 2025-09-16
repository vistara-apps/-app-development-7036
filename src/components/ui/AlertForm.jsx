import React, { useState } from 'react';
import Card from './Card';
import { X } from 'lucide-react';

const AlertForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'flow',
    condition: '',
    threshold: '',
    channels: ['email'],
  });

  const alertTypes = [
    { value: 'flow', label: 'Cross-Chain Flow' },
    { value: 'protocol', label: 'Protocol TVL' },
    { value: 'portfolio', label: 'Portfolio Change' },
    { value: 'signal', label: 'Strategy Signal' },
  ];

  const conditions = {
    flow: [
      { value: 'volume_above', label: 'Volume Above' },
      { value: 'volume_below', label: 'Volume Below' },
      { value: 'net_flow_above', label: 'Net Flow Above' },
      { value: 'net_flow_below', label: 'Net Flow Below' },
    ],
    protocol: [
      { value: 'tvl_above', label: 'TVL Above' },
      { value: 'tvl_below', label: 'TVL Below' },
      { value: 'change_above', label: 'Change Above' },
      { value: 'change_below', label: 'Change Below' },
    ],
    portfolio: [
      { value: 'value_above', label: 'Value Above' },
      { value: 'value_below', label: 'Value Below' },
      { value: 'pnl_above', label: 'PnL Above' },
      { value: 'pnl_below', label: 'PnL Below' },
    ],
    signal: [
      { value: 'confidence_above', label: 'Confidence Above' },
      { value: 'new_entry', label: 'New Entry Signal' },
      { value: 'new_exit', label: 'New Exit Signal' },
    ],
  };

  const channels = [
    { value: 'email', label: 'Email' },
    { value: 'push', label: 'Push Notification' },
    { value: 'telegram', label: 'Telegram' },
    { value: 'webhook', label: 'Webhook' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      status: 'Active',
    });
  };

  const toggleChannel = (channel) => {
    if (formData.channels.includes(channel)) {
      setFormData({
        ...formData,
        channels: formData.channels.filter(c => c !== channel),
      });
    } else {
      setFormData({
        ...formData,
        channels: [...formData.channels, channel],
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="p-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-xl font-semibold text-text-primary">Create Alert</h3>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-md">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Alert Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., ETH High Volume Alert"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Alert Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value, condition: '' })}
              className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {alertTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Condition
            </label>
            <select
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">Select condition</option>
              {conditions[formData.type]?.map((condition) => (
                <option key={condition.value} value={condition.value}>
                  {condition.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Threshold Value
            </label>
            <input
              type="text"
              value={formData.threshold}
              onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
              className="w-full px-3 py-2 bg-surface border border-surface rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., $100M, 5%, 0.8"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Notification Channels
            </label>
            <div className="space-y-2">
              {channels.map((channel) => (
                <label key={channel.value} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.channels.includes(channel.value)}
                    onChange={() => toggleChannel(channel.value)}
                    className="w-4 h-4 text-primary bg-surface border-surface rounded focus:ring-primary"
                  />
                  <span className="text-text-primary">{channel.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-sm pt-md">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-surface text-text-primary rounded-lg font-medium hover:bg-surface/80 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Create Alert
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default AlertForm;