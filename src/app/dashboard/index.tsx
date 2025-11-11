"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IKPI } from "./types";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export const Dashboard = () => {
  const kpis: IKPI[] = [
    {
      title: "Total Assets in Operation",
      description: "Total assets in operation",
      value: 23,
      percentage: false,
    },
    {
      title: "Resolved Work Orders",
      description: "Work orders resolved",
      value: 12,
      percentage: false,
    },
    {
      title: "Pending Work Orders",
      description: "Work orders pending",
      value: 11,
      percentage: false,
    },
    {
      title: "Total Work Orders",
      description: "Total work orders",
      value: 23,
      percentage: false,
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <span className="text-muted-foreground text-lg font-medium">
        {"Stats for KPI's and health of the company."}
      </span>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
        <WorkOrdersTable />
        <OverallHealth />
      </div>
    </div>
  );
};

const KPICard = ({ title, description, value, percentage }: IKPI) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        {percentage && (
          <p className="text-muted-foreground text-sm">{value}%</p>
        )}
      </CardContent>
    </Card>
  );
};

const WorkOrdersTable = () => {
  return (
    <Card className="col-span-5 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>Work Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>Work Order</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell>Updated At</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Work Order 1</TableCell>
              <TableCell>Status 1</TableCell>
              <TableCell>Priority 1</TableCell>
              <TableCell>Created At 1</TableCell>
              <TableCell>Updated At 1</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

const OverallHealth = () => {
  const data = [
    { name: "Group A", value: 400 },
    { name: "Group B", value: 300 },
    { name: "Group C", value: 300 },
    { name: "Group D", value: 200 },
  ];

  return (
    <Card className="col-span-5 md:col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Overall Health</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
            />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
