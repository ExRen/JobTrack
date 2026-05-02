"use client";

import { StatusBadge } from "./StatusBadge";
import { formatDate } from "@/lib/utils/date";
import { SOURCE_LABELS, LOCATION_LABELS, JOB_TYPE_LABELS } from "@/lib/utils/status";
import type { ApplicationSource, JobType } from "@/lib/utils/status";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar, Briefcase, MoreVertical, Pencil, Trash2, Eye, Tag } from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

interface ApplicationCardProps {
  data: any[];
  onEdit: (app: any) => void;
  onDelete: (id: string) => void;
}

function getSourceLabel(source: string): string {
  if (source.startsWith("CUSTOM:")) return source.replace("CUSTOM:", "");
  return SOURCE_LABELS[source as ApplicationSource] || source;
}

export function ApplicationCards({ data, onEdit, onDelete }: ApplicationCardProps) {
  return (
    <div className="grid gap-3">
      {data.map((app) => (
        <Card
          key={app.id}
          className="border-border hover:border-primary/30 transition-all duration-200 hover:shadow-md"
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Link
                    href={`/applications/${app.id}`}
                    className="font-semibold text-sm truncate hover:text-primary transition-colors"
                  >
                    {app.companyName}
                  </Link>
                  <StatusBadge status={app.status} size="sm" />
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {app.position}
                </p>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger className="h-8 w-8 flex-shrink-0 cursor-pointer inline-flex items-center justify-center rounded-lg hover:bg-accent transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem className="cursor-pointer" onClick={() => window.location.href = `/applications/${app.id}`}>
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(app)} className="cursor-pointer">
                    <Pencil className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => onDelete(app.id)}
                    className="text-destructive focus:text-destructive cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {formatDate(app.applyDate)}
              </span>
              <span className="flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {JOB_TYPE_LABELS[app.jobType as JobType] || "Full-time"}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {getSourceLabel(app.source)}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {LOCATION_LABELS[app.locationType as keyof typeof LOCATION_LABELS]}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
