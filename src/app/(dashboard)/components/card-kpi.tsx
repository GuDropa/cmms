import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IKPI } from "@/app/(dashboard)/types";

export const CardKpi = ({ title, description, value, percentage }: IKPI) => {
  return (
    <Card className="gap-0">
      <CardHeader>
        <CardTitle className="text-3xl font-bold">
          {value}
          <span className="text-muted-foreground text-sm">
            {percentage && "%"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="">
        <CardTitle className="text-lg font-medium">{title}</CardTitle>
        <CardDescription className="text-muted-foreground text-xs">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
};
