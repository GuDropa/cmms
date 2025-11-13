import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IKPI } from "../types";

export const CardKpi = ({ title, description, value, percentage }: IKPI) => {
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
