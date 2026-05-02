"use client";

import { Badge } from "@/components/ui/badge";
import { STATUS_CONFIG } from "@/lib/utils/status";
import type { ApplicationStatus } from "@/lib/utils/status";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: ApplicationStatus;
  size?: "sm" | "md";
}

export function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return (
    <Badge
      variant="secondary"
      className={cn(
        "font-medium border-0 transition-colors",
        config.bgColor,
        config.textColor,
        config.darkBgColor,
        config.darkTextColor,
        size === "sm" ? "text-[10px] px-2 py-0" : "text-xs px-2.5 py-0.5"
      )}
    >
      {config.label}
    </Badge>
  );
}
