import { cn } from "@/lib/utils";
import type { Order } from "@/lib/types";
import { CheckCircle2, Circle, Package, Truck } from "lucide-react";

type OrderStatusTrackerProps = {
  status: Order["status"];
};

const statuses = [
  { name: "Processing", icon: Package },
  { name: "Out for Delivery", icon: Truck },
  { name: "Delivered", icon: CheckCircle2 },
] as const;

export function OrderStatusTracker({ status }: OrderStatusTrackerProps) {
  const currentStatusIndex = statuses.findIndex((s) => s.name === status);

  return (
    <div className="flex items-center justify-between w-full max-w-md p-4">
      {statuses.map((s, index) => {
        const isCompleted = index < currentStatusIndex;
        const isCurrent = index === currentStatusIndex;

        return (
          <div key={s.name} className="flex flex-col items-center text-center">
            <div
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-full border-2",
                isCompleted || isCurrent ? "border-primary bg-primary/10" : "border-border bg-secondary",
              )}
            >
              <s.icon
                className={cn(
                  "w-6 h-6",
                  isCompleted || isCurrent ? "text-primary" : "text-muted-foreground",
                )}
              />
            </div>
            <p
              className={cn(
                "mt-2 text-sm font-medium",
                isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {s.name}
            </p>
          </div>
        );
      })}
    </div>
  );
}
