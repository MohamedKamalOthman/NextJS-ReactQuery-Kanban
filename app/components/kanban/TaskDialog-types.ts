import type { Task, TaskColumn, TaskPriority } from "@/api/tasks/types";

export type TaskDialogMode = "create" | "edit";

export interface TaskDialogProps {
  open: boolean;
  mode: TaskDialogMode;
  task: Task | null;
  defaultColumn?: TaskColumn;
  onClose: () => void;
  onSave: (data: {
    title: string;
    description: string;
    column: TaskColumn;
    priority: TaskPriority;
  }) => void;
  isSubmitting: boolean;
}

export interface FormState {
  title: string;
  description: string;
  column: TaskColumn;
  priority: TaskPriority;
}
