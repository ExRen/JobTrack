"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createApplicationSchema,
  type CreateApplicationInput,
} from "@/lib/validations/application.schema";
import { useCreateApplication, useUpdateApplication } from "@/hooks/useApplications";
import { useCustomSources } from "@/hooks/useCustomSources";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_SOURCES, ALL_STATUSES, ALL_LOCATIONS, ALL_JOB_TYPES, SOURCE_LABELS, STATUS_CONFIG, LOCATION_LABELS, JOB_TYPE_LABELS } from "@/lib/utils/status";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface ApplicationFormProps {
  open: boolean;
  onClose: () => void;
  initialData?: any;
}

export function ApplicationForm({ open, onClose, initialData }: ApplicationFormProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const createMutation = useCreateApplication();
  const updateMutation = useUpdateApplication();
  const { data: customSources } = useCustomSources();
  const isEditing = !!initialData;

  const form = useForm<CreateApplicationInput>({
    resolver: zodResolver(createApplicationSchema),
    defaultValues: initialData
      ? {
          ...initialData,
          applyDate: new Date(initialData.applyDate),
          applicationUrl: initialData.applicationUrl || "",
          salaryRange: initialData.salaryRange || "",
          notes: initialData.notes || "",
          jobType: initialData.jobType || "FULL_TIME",
        }
      : {
          companyName: "",
          position: "",
          applyDate: new Date(),
          applicationUrl: "",
          source: "OTHER" as const,
          status: "APPLIED" as const,
          salaryRange: "",
          locationType: "ONSITE" as const,
          jobType: "FULL_TIME" as const,
          notes: "",
        },
  });

  const onSubmit = async (data: CreateApplicationInput) => {
    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id: initialData.id, data });
        toast.success("Application updated successfully!");
      } else {
        await createMutation.mutateAsync(data);
        toast.success("Application added successfully!");
      }
      form.reset();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "Something went wrong");
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  // Merge built-in sources with custom sources
  const allSourceOptions = [
    ...ALL_SOURCES.map((s) => ({ value: s, label: SOURCE_LABELS[s] })),
    ...(customSources || []).map((s) => ({ value: `CUSTOM:${s.name}`, label: s.name })),
  ];

  const formContent = (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name *</Label>
          <Input
            id="companyName"
            placeholder="e.g. Google"
            {...form.register("companyName")}
          />
          {form.formState.errors.companyName && (
            <p className="text-xs text-destructive">
              {form.formState.errors.companyName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="position">Position *</Label>
          <Input
            id="position"
            placeholder="e.g. Frontend Developer"
            {...form.register("position")}
          />
          {form.formState.errors.position && (
            <p className="text-xs text-destructive">
              {form.formState.errors.position.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="applyDate">Apply Date *</Label>
          <Input
            id="applyDate"
            type="date"
            {...form.register("applyDate", { valueAsDate: true })}
          />
        </div>

        <div className="space-y-2">
          <Label>Source</Label>
          <Select
            value={form.watch("source")}
            onValueChange={(v) => form.setValue("source", v as any)}
          >
            <SelectTrigger className="cursor-pointer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {allSourceOptions.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Status</Label>
          <Select
            value={form.watch("status")}
            onValueChange={(v) => form.setValue("status", v as any)}
          >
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
        </div>

        <div className="space-y-2">
          <Label>Location Type</Label>
          <Select
            value={form.watch("locationType")}
            onValueChange={(v) => form.setValue("locationType", v as any)}
          >
            <SelectTrigger className="cursor-pointer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ALL_LOCATIONS.map((l) => (
                <SelectItem key={l} value={l}>
                  {LOCATION_LABELS[l]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Job Type</Label>
          <Select
            value={form.watch("jobType")}
            onValueChange={(v) => form.setValue("jobType", v as any)}
          >
            <SelectTrigger className="cursor-pointer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ALL_JOB_TYPES.map((j) => (
                <SelectItem key={j} value={j}>
                  {JOB_TYPE_LABELS[j]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryRange">Salary Range</Label>
          <Input
            id="salaryRange"
            placeholder="e.g. 10-15M IDR"
            {...form.register("salaryRange")}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="applicationUrl">Application URL</Label>
        <Input
          id="applicationUrl"
          placeholder="https://..."
          {...form.register("applicationUrl")}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Additional notes..."
          rows={3}
          {...form.register("notes")}
        />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer">
          Cancel
        </Button>
        <Button type="submit" disabled={isPending} className="cursor-pointer">
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {isEditing ? "Updating..." : "Adding..."}
            </>
          ) : isEditing ? (
            "Update Application"
          ) : (
            "Add Application"
          )}
        </Button>
      </div>
    </form>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Edit Application" : "Add New Application"}
            </DialogTitle>
          </DialogHeader>
          {formContent}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onClose}>
      <DrawerContent className="max-h-[90vh]">
        <DrawerHeader>
          <DrawerTitle>
            {isEditing ? "Edit Application" : "Add New Application"}
          </DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-6 overflow-y-auto">{formContent}</div>
      </DrawerContent>
    </Drawer>
  );
}
