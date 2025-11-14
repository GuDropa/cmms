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
      title: "Work Order 1",
      status: "Resolved",
      priority: "High",
      health: 85,
      location: "Sector B",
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
