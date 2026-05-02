"use client";

import { Card, CardContent } from "@/components/ui/card";
import { FileText, TrendingUp, BarChart3, Trophy } from "lucide-react";

interface StatsCardsProps {
  total: number;
  inProgress: number;
  responseRate: number;
  successRate: number;
}

const STATS = [
  {
    key: "total",
    label: "Total Applications",
    icon: FileText,
    color: "text-primary",
    bg: "bg-primary/10",
    format: (v: number) => v.toString(),
  },
  {
    key: "inProgress",
    label: "In Progress",
    icon: TrendingUp,
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    format: (v: number) => v.toString(),
  },
  {
    key: "responseRate",
    label: "Response Rate",
    icon: BarChart3,
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    format: (v: number) => `${v}%`,
  },
  {
    key: "successRate",
    label: "Success Rate",
    icon: Trophy,
    color: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-500/10",
    format: (v: number) => `${v}%`,
  },
] as const;

export function StatsCards({ total, inProgress, responseRate, successRate }: StatsCardsProps) {
  const values = { total, inProgress, responseRate, successRate };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {STATS.map((stat) => (
        <Card
          key={stat.key}
          className="border-border hover:border-primary/20 transition-all duration-200 hover:shadow-md"
        >
          <CardContent className="p-4 md:p-5">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight">
                  {stat.format(values[stat.key])}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
