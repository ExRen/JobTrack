"use client";

import { useStats } from "@/hooks/useStats";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { ApplicationBarChart } from "@/components/dashboard/ApplicationBarChart";
import { SourceDonutChart } from "@/components/dashboard/SourceDonutChart";
import { RecentApplications } from "@/components/dashboard/RecentApplications";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { data, isLoading } = useStats();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <Skeleton className="h-8 w-40 mb-1" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-72 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Your job search overview at a glance
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards
        total={data?.total || 0}
        inProgress={data?.inProgress || 0}
        responseRate={data?.responseRate || 0}
        successRate={data?.successRate || 0}
      />

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FunnelChart data={data?.statusDistribution || []} />
        <ApplicationBarChart data={data?.weeklyData || []} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SourceDonutChart data={data?.sourceDistribution || []} />
        <RecentApplications data={data?.recent || []} />
      </div>
    </div>
  );
}
