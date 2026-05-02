"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/applications/StatusBadge";
import { formatRelative } from "@/lib/utils/date";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RecentApplicationsProps {
  data: any[];
}

export function RecentApplications({ data }: RecentApplicationsProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base">Recent Applications</CardTitle>
        <Link
          href="/applications"
          className="text-xs text-primary hover:underline flex items-center gap-1"
        >
          View all
          <ArrowRight className="w-3 h-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            No applications yet
          </p>
        ) : (
          <div className="space-y-3">
            {data.map((app) => (
              <Link
                key={app.id}
                href={`/applications/${app.id}`}
                className="flex items-center justify-between gap-3 p-3 -mx-1 rounded-xl hover:bg-muted/50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate">{app.companyName}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {app.position}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <StatusBadge status={app.status} size="sm" />
                  <span className="text-[10px] text-muted-foreground">
                    {formatRelative(app.createdAt)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
