import type { Task, TaskColumn } from "@/api/tasks/types";

export interface KanbanColumnProps {
  column: TaskColumn;
  search: string;
  onAdd: (column: TaskColumn) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onMoveTask: (task: Task, targetColumn: TaskColumn) => void;
}

export interface KanbanItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export interface KanbanDragItem {
  task: Task;
}
