"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useApplications, useDeleteApplication } from "@/hooks/useApplications";
import { useDebounce } from "@/hooks/useDebounce";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { ApplicationForm } from "@/components/applications/ApplicationForm";
import { ApplicationTable } from "@/components/applications/ApplicationTable";
import { ApplicationCards } from "@/components/applications/ApplicationCard";
import { ApplicationFilters } from "@/components/applications/ApplicationFilters";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, FileText } from "lucide-react";
import { toast } from "sonner";

export default function ApplicationsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [source, setSource] = useState("all");
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<any>(null);

  const debouncedSearch = useDebounce(search, 300);
  const deleteMutation = useDeleteApplication();

  // Open form if ?new=true in URL (from bottom tab bar)
  useEffect(() => {
    if (searchParams.get("new") === "true") {
      setFormOpen(true);
      router.replace("/applications");
    }
  }, [searchParams, router]);

  const { data, isLoading } = useApplications({
    page,
    limit: 20,
    search: debouncedSearch,
    status: status !== "all" ? status : undefined,
    source: source !== "all" ? source : undefined,
    sortBy: "applyDate",
    sortOrder: "desc",
  });

  const handleEdit = (app: any) => {
    setEditingApp(app);
    setFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this application?")) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Application deleted");
    } catch {
      toast.error("Failed to delete application");
    }
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingApp(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Applications</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {data?.pagination.total ?? 0} total applications
          </p>
        </div>
        <Button onClick={() => setFormOpen(true)} className="hidden sm:flex items-center gap-2 cursor-pointer">
          <Plus className="w-4 h-4" />
          Add Application
        </Button>
      </div>

      {/* Filters */}
      <ApplicationFilters
        search={search}
        onSearchChange={(v) => { setSearch(v); setPage(1); }}
        status={status}
        onStatusChange={(v) => { setStatus(v); setPage(1); }}
        source={source}
        onSourceChange={(v) => { setSource(v); setPage(1); }}
      />

      {/* Content */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-xl" />
          ))}
        </div>
      ) : data?.data.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg mb-1">No applications yet</h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-sm">
            Start tracking your job hunt by adding your first application.
          </p>
          <Button onClick={() => setFormOpen(true)} className="cursor-pointer">
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Application
          </Button>
        </div>
      ) : (
        <>
          {isDesktop ? (
            <ApplicationTable
              data={data!.data}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <ApplicationCards
              data={data!.data}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}

          {/* Pagination */}
          {data && data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="cursor-pointer"
              >
                Previous
              </Button>
              <span className="text-sm text-muted-foreground px-3">
                Page {page} of {data.pagination.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(data.pagination.totalPages, p + 1))}
                disabled={page === data.pagination.totalPages}
                className="cursor-pointer"
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Form Modal */}
      <ApplicationForm
        open={formOpen}
        onClose={handleFormClose}
        initialData={editingApp}
      />
    </div>
  );
}
