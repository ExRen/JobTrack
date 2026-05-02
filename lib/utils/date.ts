import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns";

export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return format(d, "MMM dd, yyyy");
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date);
  return format(d, "MMM dd, yyyy HH:mm");
}

export function formatRelative(date: Date | string): string {
  const d = new Date(date);
  if (isToday(d)) return `Today, ${format(d, "HH:mm")}`;
  if (isYesterday(d)) return `Yesterday, ${format(d, "HH:mm")}`;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function formatDateForInput(date: Date | string): string {
  const d = new Date(date);
  return format(d, "yyyy-MM-dd");
}
