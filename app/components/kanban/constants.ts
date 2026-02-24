import type { TaskColumn, TaskPriority } from "@/api/tasks/types";

export const COLUMN_LABELS: Record<TaskColumn, string> = {
  backlog: "TO DO",
  in_progress: "IN PROGRESS",
  review: "IN REVIEW",
  done: "DONE",
};

export const COLUMN_COLORS: Record<TaskColumn, string> = {
  backlog: "#3b82f6",
  in_progress: "#f97316",
  review: "#a855f7",
  done: "#22c55e",
};

export const PRIORITY_CONFIG: Record<
  TaskPriority,
  { label: string; color: string; bg: string }
> = {
  high: { label: "HIGH", color: "#dc2626", bg: "#fee2e2" },
  medium: { label: "MEDIUM", color: "#d97706", bg: "#fef3c7" },
  low: { label: "LOW", color: "#2563eb", bg: "#dbeafe" },
};

export const DND_ITEM_TYPE = "kanbanItem";
