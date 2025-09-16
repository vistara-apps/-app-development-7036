import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from './Card';

const FlowChart = () => {
  const data = [
    { time: '00:00', inflow: 120, outflow: 80, net: 40 },
    { time: '04:00', inflow: 150, outflow: 90, net: 60 },
    { time: '08:00', inflow: 180, outflow: 110, net: 70 },
    { time: '12:00', inflow: 200, outflow: 130, net: 70 },
    { time: '16:00', inflow: 170, outflow: 120, net: 50 },
    { time: '20:00', inflow: 160, outflow: 100, net: 60 },
    { time: '24:00', inflow: 140, outflow: 95, net: 45 },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Cross-Chain Flow Trends (24h)
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 25%)" />
            <XAxis 
              dataKey="time" 
              stroke="hsl(0 0% 75%)"
              fontSize={12}
            />
            <YAxis 
              stroke="hsl(0 0% 75%)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220 20% 15%)',
                border: '1px solid hsl(220 20% 25%)',
                borderRadius: '8px',
                color: 'hsl(0 0% 95%)'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="inflow" 
              stroke="hsl(120 70% 50%)" 
              strokeWidth={2}
              name="Inflow ($M)"
            />
            <Line 
              type="monotone" 
              dataKey="outflow" 
              stroke="hsl(0 70% 50%)" 
              strokeWidth={2}
              name="Outflow ($M)"
            />
            <Line 
              type="monotone" 
              dataKey="net" 
              stroke="hsl(204 71% 60%)" 
              strokeWidth={2}
              name="Net Flow ($M)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default FlowChart;