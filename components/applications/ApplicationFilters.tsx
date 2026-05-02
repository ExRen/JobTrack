"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X } from "lucide-react";
import { ALL_STATUSES, ALL_SOURCES, STATUS_CONFIG, SOURCE_LABELS } from "@/lib/utils/status";
import { useCustomSources } from "@/hooks/useCustomSources";
import { Button } from "@/components/ui/button";

interface ApplicationFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  source: string;
  onSourceChange: (v: string) => void;
}

export function ApplicationFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
}: ApplicationFiltersProps) {
  const { data: customSources } = useCustomSources();
  const hasFilters = search || status || source;

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search company or position..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9 h-10"
        />
      </div>

      <div className="flex gap-2">
        <Select value={status} onValueChange={(v) => onStatusChange(v ?? "all")}>
          <SelectTrigger className="w-[140px] h-10 cursor-pointer">
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            {ALL_STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {STATUS_CONFIG[s].label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={source} onValueChange={(v) => onSourceChange(v ?? "all")}>
          <SelectTrigger className="w-[140px] h-10 cursor-pointer">
            <SelectValue placeholder="All Sources" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            {ALL_SOURCES.map((s) => (
              <SelectItem key={s} value={s}>
                {SOURCE_LABELS[s]}
              </SelectItem>
            ))}
            {customSources && customSources.length > 0 && (
              <>
                {customSources.map((s) => (
                  <SelectItem key={`custom-${s.id}`} value={`CUSTOM:${s.name}`}>
                    {s.name}
                  </SelectItem>
                ))}
              </>
            )}
          </SelectContent>
        </Select>

        {hasFilters && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              onSearchChange("");
              onStatusChange("all");
              onSourceChange("all");
            }}
            className="h-10 w-10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
