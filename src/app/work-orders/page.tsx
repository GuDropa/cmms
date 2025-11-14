import { TableWorkOrders } from "@/app/work-orders/table-work-orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { PlusIcon } from "lucide-react";

export default function WorkOrdersPage() {
  return (
    <div>
      <header className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">Work Orders</h1>
          <span className="text-muted-foreground text-lg font-medium">
            {"List of work orders for all assets."}
          </span>
        </div>
        <div className="flex items-end">
          <Button className="bg-green-500 cursor-pointer hover:bg-green-700">
            <PlusIcon />
            <span>Work Order</span>
          </Button>
        </div>
      </header>
      <section className="mt-5">
        <CardTableWorkOrders />
      </section>
    </div>
  );
}

const CardTableWorkOrders = () => {
  return (
    <Card>
      {/* <CardHeader>
        <Input />
      </CardHeader> */}
      <CardContent>
        <TableWorkOrders />
      </CardContent>
    </Card>
  );
};
