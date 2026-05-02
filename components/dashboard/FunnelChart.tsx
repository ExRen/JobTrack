"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { STATUS_CONFIG } from "@/lib/utils/status";
import type { ApplicationStatus } from "@/lib/utils/status";

interface FunnelChartProps {
  data: { name: string; value: number }[];
}

const FUNNEL_ORDER: ApplicationStatus[] = [
  "APPLIED",
  "SCREENING",
  "INTERVIEW",
  "OFFERING",
  "ACCEPTED",
];

export function FunnelChart({ data }: FunnelChartProps) {
  const orderedData = FUNNEL_ORDER.map((status) => ({
    status,
    count: data.find((d) => d.name === status)?.value || 0,
    config: STATUS_CONFIG[status],
  }));

  const maxCount = Math.max(...orderedData.map((d) => d.count), 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Application Funnel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {orderedData.map((item) => {
          const width = Math.max((item.count / maxCount) * 100, 8);
          return (
            <div key={item.status} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground font-medium">
                  {item.config.label}
                </span>
                <span className="font-bold tabular-nums">{item.count}</span>
              </div>
              <div className="h-8 bg-muted rounded-lg overflow-hidden">
                <div
                  className="h-full rounded-lg transition-all duration-700 ease-out flex items-center justify-end pr-2"
                  style={{
                    width: `${width}%`,
                    backgroundColor: item.config.color,
                  }}
                />
              </div>
            </div>
          );
        })}

        {/* Rejected & Ghosted */}
        <div className="pt-2 border-t border-border mt-3 flex gap-4 text-sm text-muted-foreground">
          <span>
            Rejected:{" "}
            <span className="font-semibold text-red-500">
              {data.find((d) => d.name === "REJECTED")?.value || 0}
            </span>
          </span>
          <span>
            Ghosted:{" "}
            <span className="font-semibold text-gray-500">
              {data.find((d) => d.name === "GHOSTED")?.value || 0}
            </span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
