"use client";

import { useState, use } from "react";
import { useApplication, useDeleteApplication, useUpdateStatus, useStatusHistory } from "@/hooks/useApplications";
import { StatusBadge } from "@/components/applications/StatusBadge";
import { StatusTimeline } from "@/components/applications/StatusTimeline";
import { ApplicationForm } from "@/components/applications/ApplicationForm";
import { formatDate, formatRelative } from "@/lib/utils/date";
import { SOURCE_LABELS, LOCATION_LABELS, ALL_STATUSES, STATUS_CONFIG, JOB_TYPE_LABELS } from "@/lib/utils/status";
import type { ApplicationStatus, ApplicationSource, JobType } from "@/lib/utils/status";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  ExternalLink,
  Building2,
  Briefcase,
  Calendar,
  MapPin,
  DollarSign,
  Globe,
  StickyNote,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

function getSourceLabel(source: string): string {
  if (source.startsWith("CUSTOM:")) return source.replace("CUSTOM:", "");
  return SOURCE_LABELS[source as ApplicationSource] || source;
}

export default function ApplicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { data: app, isLoading } = useApplication(id);
  const { data: history } = useStatusHistory(id);
  const updateStatus = useUpdateStatus();
  const deleteApp = useDeleteApplication();
  const [editOpen, setEditOpen] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    try {
      await updateStatus.mutateAsync({
        id,
        data: { status: newStatus as ApplicationStatus },
      });
      toast.success(`Status updated to ${STATUS_CONFIG[newStatus as ApplicationStatus].label}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this application? This cannot be undone.")) return;
    try {
      await deleteApp.mutateAsync(id);
      toast.success("Application deleted");
      router.push("/applications");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-xl font-semibold mb-2">Application not found</h2>
        <Link href="/applications">
          <Button variant="outline">Back to Applications</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/applications">Applications</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{app.companyName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold tracking-tight">{app.companyName}</h1>
            <StatusBadge status={app.status} />
          </div>
          <p className="text-lg text-muted-foreground">{app.position}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)} className="cursor-pointer">
            <Pencil className="w-4 h-4 mr-1.5" />
            Edit
          </Button>
          {app.applicationUrl && (
            <a href={app.applicationUrl} target="_blank" rel="noopener">
              <Button variant="outline" size="sm" className="cursor-pointer">
                <ExternalLink className="w-4 h-4 mr-1.5" />
                Open Link
              </Button>
            </a>
          )}
          <Button variant="outline" size="sm" onClick={handleDelete} className="text-destructive hover:text-destructive cursor-pointer">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Application Details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Company</p>
                  <p className="font-medium text-sm">{app.companyName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Position</p>
                  <p className="font-medium text-sm">{app.position}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Applied On</p>
                  <p className="font-medium text-sm">{formatDate(app.applyDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Source</p>
                  <p className="font-medium text-sm">
                    {getSourceLabel(app.source)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium text-sm">
                    {LOCATION_LABELS[app.locationType as keyof typeof LOCATION_LABELS]}
                  </p>
                </div>
              </div>
              {app.salaryRange && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Salary Range</p>
                    <p className="font-medium text-sm">{app.salaryRange}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-4 h-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Job Type</p>
                  <p className="font-medium text-sm">
                    {JOB_TYPE_LABELS[app.jobType as JobType] || "Full-time"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {app.notes && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <StickyNote className="w-4 h-4" />
                  Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                  {app.notes}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Status Update */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Update Status</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={app.status} onValueChange={(v) => v && handleStatusChange(v)}>
                <SelectTrigger className="cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ALL_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {STATUS_CONFIG[s].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Status History</CardTitle>
            </CardHeader>
            <CardContent>
              {history && history.length > 0 ? (
                <StatusTimeline history={history} />
              ) : (
                <p className="text-sm text-muted-foreground">No history yet.</p>
              )}
            </CardContent>
          </Card>

          {/* Meta */}
          <Card>
            <CardContent className="pt-6 text-xs text-muted-foreground space-y-2">
              <p>Created: {formatRelative(app.createdAt)}</p>
              <p>Updated: {formatRelative(app.updatedAt)}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <ApplicationForm open={editOpen} onClose={() => setEditOpen(false)} initialData={app} />
    </div>
  );
}
