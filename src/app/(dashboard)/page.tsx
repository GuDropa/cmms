import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IKPI } from "./types";
import { ChartOverallHealth } from "./components/chart-health";
import { CardKpi } from "./components/card-kpi";
import { TableWorkOrders } from "./components/table-work-orders";

export default function DashboardPage() {
  const kpis: IKPI[] = [
    {
      title: "Online Assets",
      description: "Total assets in operation",
      value: 23,
      percentage: false,
    },
    {
      title: "Pending Work Orders",
      description: "Work orders that need to be completed",
      value: 12,
      percentage: false,
    },
    {
      title: "Critical Alerts",
      description: "Alerts that require immediate attention",
      value: 11,
      percentage: false,
    },
    {
      title: "General Efficiency",
      description: "Efficiency of the company",
      value: 23,
      percentage: true,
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
          <CardKpi key={kpi.title} {...kpi} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-4">
        <CardWorkOrdersTableCard />

        <CardOverallHealthChart />
      </div>
    </div>
  );
}

const CardWorkOrdersTableCard = () => {
  return (
    <Card className="col-span-5 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>Work Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <TableWorkOrders />
      </CardContent>
    </Card>
  );
};

const CardOverallHealthChart = () => {
  return (
    <Card className="col-span-5 md:col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle>Overall Health</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartOverallHealth />
      </CardContent>
    </Card>
  );
};

