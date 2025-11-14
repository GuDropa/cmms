import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
} from "@/components/ui/table";

// This would come from an API in the future
const getWorkOrders = async () => {
  return [
    {
      id: "1",
      title: "Check Pump-101",
      status: "To Do",
      priority: "High",
      health: 93,
      location: "Area A",
      asset: "Pump-101",
    },
    {
      id: "2",
      title: "Replace Filter-45",
      status: "To Do",
      priority: "Medium",
      health: 78,
      location: "Sector C",
      asset: "Filter-45",
    },
    {
      id: "3",
      title: "Monthly Inspection",
      status: "To Do",
      priority: "Low",
      health: 88,
      location: "Zone 4",
      asset: "General",
    },
    {
      id: "4",
      title: "Repair Engine-203",
      status: "In Progress",
      priority: "High",
      health: 60,
      location: "Sector D",
      asset: "Engine-203",
    },
    {
      id: "5",
      title: "Sensor Calibration",
      status: "In Progress",
      priority: "Medium",
      health: 72,
      location: "Lab 2",
      asset: "Sensors",
    },
    {
      id: "6",
      title: "System Cleaning",
      status: "Completed",
      priority: "Low",
      health: 90,
      location: "Workshop",
      asset: "System",
    },
    {
      id: "7",
      title: "Software Update",
      status: "Completed",
      priority: "Medium",
      health: 92,
      location: "Control Room",
      asset: "Software",
    },
    // Add more work orders...
  ];
};

export const TableWorkOrders = async () => {
  const workOrders = await getWorkOrders();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Asset</TableHead>
          <TableHead>Title</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Health (%)</TableHead>
          <TableHead>Location</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {workOrders.length > 0 ? (
          workOrders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.asset}</TableCell>
              <TableCell className="font-medium">{order.title}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.priority}</TableCell>
              <TableCell>{order.health}</TableCell>
              <TableCell>{order.location}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={5}
              className="text-center text-muted-foreground"
            >
              No work orders found
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
