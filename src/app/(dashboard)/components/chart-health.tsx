"use client";

import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";

const getHealthData = () => {
  return [
    { name: "Group A", value: 400, color: "#8884d8" },
    { name: "Group B", value: 300, color: "#82ca9d" },
    { name: "Group C", value: 300, color: "#ffc658" },
    { name: "Group D", value: 200, color: "#ff7300" },
  ];
};

export const ChartOverallHealth = () => {
  const data = getHealthData();

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={150}
          fill="primary"
        />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

