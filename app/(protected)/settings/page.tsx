"use client";

import { useState } from "react";
import { useCustomSources, useCreateCustomSource, useDeleteCustomSource } from "@/hooks/useCustomSources";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ALL_SOURCES, SOURCE_LABELS } from "@/lib/utils/status";
import { Plus, Trash2, Globe, Loader2, Settings2, Layers } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  const { data: customSources, isLoading } = useCustomSources();
  const createSource = useCreateCustomSource();
  const deleteSource = useDeleteCustomSource();
  const [newSourceName, setNewSourceName] = useState("");

  const handleAddSource = async () => {
    const name = newSourceName.trim();
    if (!name) return;

    // Check for duplicates
    const allNames = [
      ...ALL_SOURCES.map((s) => SOURCE_LABELS[s].toLowerCase()),
      ...(customSources || []).map((s) => s.name.toLowerCase()),
    ];
    if (allNames.includes(name.toLowerCase())) {
      toast.error("This source already exists.");
      return;
    }

    try {
      await createSource.mutateAsync(name);
      toast.success(`Source "${name}" added!`);
      setNewSourceName("");
    } catch (error: any) {
      toast.error(error.message || "Failed to add source");
    }
  };

  const handleDeleteSource = async (id: string, name: string) => {
    if (!confirm(`Delete "${name}" from your sources?`)) return;
    try {
      await deleteSource.mutateAsync(id);
      toast.success(`Source "${name}" removed`);
    } catch {
      toast.error("Failed to delete source");
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Settings2 className="w-6 h-6" />
          Settings
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Manage your application preferences
        </p>
      </div>

      {/* Job Sources */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Job Sources
          </CardTitle>
          <CardDescription>
            Add custom job sources beyond the built-in options. Custom sources will appear in the application form dropdown.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Built-in Sources */}
          <div className="space-y-3">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              Built-in Sources
            </Label>
            <div className="flex flex-wrap gap-2">
              {ALL_SOURCES.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted text-sm font-medium text-muted-foreground"
                >
                  <Globe className="w-3 h-3" />
                  {SOURCE_LABELS[s]}
                </span>
              ))}
            </div>
          </div>

          <Separator />

          {/* Custom Sources */}
          <div className="space-y-3">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
              Custom Sources
            </Label>

            {isLoading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-4">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading...
              </div>
            ) : customSources && customSources.length > 0 ? (
              <div className="space-y-2">
                {customSources.map((source) => (
                  <div
                    key={source.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-muted/50 border border-border group hover:border-primary/20 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{source.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteSource(source.id, source.name)}
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground py-3">
                No custom sources yet. Add one below!
              </p>
            )}

            {/* Add New Source */}
            <div className="flex gap-2 pt-2">
              <Input
                placeholder="e.g. Tech in Asia, Dice, AngelList..."
                value={newSourceName}
                onChange={(e) => setNewSourceName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSource();
                  }
                }}
                className="flex-1"
              />
              <Button
                onClick={handleAddSource}
                disabled={!newSourceName.trim() || createSource.isPending}
                className="cursor-pointer"
              >
                {createSource.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                <span className="ml-1.5 hidden sm:inline">Add</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
