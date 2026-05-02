"use client";

import { STATUS_CONFIG } from "@/lib/utils/status";
import type { ApplicationStatus } from "@/lib/utils/status";
import { formatRelative } from "@/lib/utils/date";
import { ArrowRight } from "lucide-react";

interface StatusTimelineProps {
  history: {
    id: string;
    oldStatus: ApplicationStatus | null;
    newStatus: ApplicationStatus;
    notes: string | null;
    changedAt: string;
  }[];
}

export function StatusTimeline({ history }: StatusTimelineProps) {
  return (
    <div className="space-y-4">
      {history.map((entry, index) => {
        const config = STATUS_CONFIG[entry.newStatus];
        return (
          <div key={entry.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className="w-3 h-3 rounded-full border-2 mt-1.5 flex-shrink-0"
                style={{ borderColor: config.color, backgroundColor: index === 0 ? config.color : "transparent" }}
              />
              {index < history.length - 1 && (
                <div className="w-px flex-1 bg-border mt-1" />
              )}
            </div>
            <div className="pb-4 min-w-0">
              <div className="flex items-center gap-1.5 text-sm">
                {entry.oldStatus && (
                  <>
                    <span className="text-muted-foreground">
                      {STATUS_CONFIG[entry.oldStatus].label}
                    </span>
                    <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  </>
                )}
                <span className="font-medium" style={{ color: config.color }}>
                  {config.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatRelative(entry.changedAt)}
              </p>
              {entry.notes && (
                <p className="text-xs text-muted-foreground mt-1 italic">
                  {entry.notes}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
