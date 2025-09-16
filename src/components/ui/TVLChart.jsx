import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from './Card';

const TVLChart = () => {
  const data = [
    { date: '2024-01-01', uniswap: 4200, aave: 3800, compound: 2100, arbitrum: 1900 },
    { date: '2024-01-02', uniswap: 4250, aave: 3850, compound: 2080, arbitrum: 1950 },
    { date: '2024-01-03', uniswap: 4180, aave: 3780, compound: 2120, arbitrum: 1980 },
    { date: '2024-01-04', uniswap: 4300, aave: 3900, compound: 2050, arbitrum: 2000 },
    { date: '2024-01-05', uniswap: 4350, aave: 3920, compound: 2090, arbitrum: 2050 },
    { date: '2024-01-06', uniswap: 4200, aave: 3800, compound: 2100, arbitrum: 1900 },
    { date: '2024-01-07', uniswap: 4280, aave: 3880, compound: 2110, arbitrum: 1920 },
  ];

  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold text-text-primary mb-md">
        Protocol TVL Trends (7d)
      </h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
              tickFormatter={(value) => `$${value}M`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(220 20% 15%)',
                border: '1px solid hsl(220 20% 25%)',
                borderRadius: '8px',
                color: 'hsl(0 0% 95%)'
              }}
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
              formatter={(value, name) => [`$${value}M`, name]}
            />
            <Area 
              type="monotone" 
              dataKey="uniswap" 
              stackId="1"
              stroke="hsl(204 71% 60%)" 
              fill="hsl(204 71% 60%)"
              fillOpacity={0.8}
              name="Uniswap"
            />
            <Area 
              type="monotone" 
              dataKey="aave" 
              stackId="1"
              stroke="hsl(120 70% 50%)" 
              fill="hsl(120 70% 50%)"
              fillOpacity={0.8}
              name="Aave"
            />
            <Area 
              type="monotone" 
              dataKey="compound" 
              stackId="1"
              stroke="hsl(300 75% 75%)" 
              fill="hsl(300 75% 75%)"
              fillOpacity={0.8}
              name="Compound"
            />
            <Area 
              type="monotone" 
              dataKey="arbitrum" 
              stackId="1"
              stroke="hsl(45 100% 60%)" 
              fill="hsl(45 100% 60%)"
              fillOpacity={0.8}
              name="Arbitrum Bridge"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default TVLChart;