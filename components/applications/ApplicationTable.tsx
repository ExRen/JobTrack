"use client";

import { StatusBadge } from "./StatusBadge";
import { formatDate } from "@/lib/utils/date";
import { SOURCE_LABELS, LOCATION_LABELS, JOB_TYPE_LABELS } from "@/lib/utils/status";
import type { ApplicationSource, JobType } from "@/lib/utils/status";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Pencil, Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";

interface ApplicationTableProps {
  data: any[];
  onEdit: (app: any) => void;
  onDelete: (id: string) => void;
}

function getSourceLabel(source: string): string {
  if (source.startsWith("CUSTOM:")) return source.replace("CUSTOM:", "");
  return SOURCE_LABELS[source as ApplicationSource] || source;
}

export function ApplicationTable({ data, onEdit, onDelete }: ApplicationTableProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">Company</TableHead>
            <TableHead className="font-semibold">Position</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold hidden md:table-cell">Type</TableHead>
            <TableHead className="font-semibold hidden lg:table-cell">Source</TableHead>
            <TableHead className="font-semibold hidden xl:table-cell">Location</TableHead>
            <TableHead className="font-semibold hidden sm:table-cell">Apply Date</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((app) => (
            <TableRow
              key={app.id}
              className="hover:bg-muted/30 transition-colors cursor-pointer group"
            >
              <TableCell>
                <Link href={`/applications/${app.id}`} className="font-medium hover:text-primary transition-colors">
                  {app.companyName}
                </Link>
              </TableCell>
              <TableCell className="text-muted-foreground">{app.position}</TableCell>
              <TableCell>
                <StatusBadge status={app.status} />
              </TableCell>
              <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-xs font-medium">
                  {JOB_TYPE_LABELS[app.jobType as JobType] || "Full-time"}
                </span>
              </TableCell>
              <TableCell className="hidden lg:table-cell text-muted-foreground text-sm">
                {getSourceLabel(app.source)}
              </TableCell>
              <TableCell className="hidden xl:table-cell text-muted-foreground text-sm">
                {LOCATION_LABELS[app.locationType as keyof typeof LOCATION_LABELS]}
              </TableCell>
              <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">
                {formatDate(app.applyDate)}
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 inline-flex items-center justify-center rounded-lg hover:bg-accent cursor-pointer">
                    <MoreHorizontal className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem className="cursor-pointer" onClick={() => window.location.href = `/applications/${app.id}`}>
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(app)} className="cursor-pointer">
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    {app.applicationUrl && (
                      <DropdownMenuItem className="cursor-pointer" onClick={() => window.open(app.applicationUrl, '_blank')}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Open Link
                      </DropdownMenuItem>
                    )}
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
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
