"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { SOURCE_LABELS } from "@/lib/utils/status";

interface SourceDonutChartProps {
  data: { name: string; value: number }[];
}

const COLORS = [
  "#003E9B",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#6B7280",
];

export function SourceDonutChart({ data }: SourceDonutChartProps) {
  const formatted = data.map((d) => ({
    ...d,
    label: SOURCE_LABELS[d.name as keyof typeof SOURCE_LABELS] || d.name,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Application Sources</CardTitle>
      </CardHeader>
      <CardContent>
        {formatted.length === 0 ? (
          <div className="h-[200px] flex items-center justify-center text-sm text-muted-foreground">
            No data yet
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie
                  data={formatted}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  dataKey="value"
                  stroke="none"
                  paddingAngle={2}
                >
                  {formatted.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    borderRadius: "0.75rem",
                    border: "1px solid var(--border)",
                    backgroundColor: "var(--card)",
                    color: "var(--card-foreground)",
                    fontSize: "13px",
                  }}
                  formatter={(value: any, name: any) => [
                    value,
                    SOURCE_LABELS[name as keyof typeof SOURCE_LABELS] || name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {formatted.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2 text-sm">
                  <div
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-muted-foreground truncate flex-1">
                    {item.label}
                  </span>
                  <span className="font-semibold tabular-nums">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
