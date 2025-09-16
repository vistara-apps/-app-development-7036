import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from './Card';

const PortfolioChart = () => {
  const data = [
    { date: '2024-01-01', portfolio: 42000, benchmark: 40000 },
    { date: '2024-01-02', portfolio: 43200, benchmark: 40800 },
    { date: '2024-01-03', portfolio: 41800, benchmark: 39500 },
    { date: '2024-01-04', portfolio: 44500, benchmark: 41200 },
    { date: '2024-01-05', portfolio: 45280, benchmark: 42000 },
    { date: '2024-01-06', portfolio: 44900, benchmark: 41800 },
    { date: '2024-01-07', portfolio: 45280, benchmark: 42100 },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Portfolio Performance vs Cross-Chain Flows
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 25%)" />
            <XAxis 
              dataKey="date" 
              stroke="hsl(0 0% 75%)"
              fontSize={12}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis 
              stroke="hsl(0 0% 75%)"
              fontSize={12}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220 20% 15%)',
                border: '1px solid hsl(220 20% 25%)',
                borderRadius: '8px',
                color: 'hsl(0 0% 95%)'
              }}
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
              formatter={(value, name) => [`$${value.toLocaleString()}`, name]}
            />
            <Line 
              type="monotone" 
              dataKey="portfolio" 
              stroke="hsl(204 71% 60%)" 
              strokeWidth={2}
              name="Your Portfolio"
            />
            <Line 
              type="monotone" 
              dataKey="benchmark" 
              stroke="hsl(0 0% 60%)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              name="Market Benchmark"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default PortfolioChart;