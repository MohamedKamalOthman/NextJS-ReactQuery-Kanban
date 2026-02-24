export const TASK_COLUMNS = [
  "backlog",
  "in_progress",
  "review",
  "done",
] as const;

export type TaskColumn = (typeof TASK_COLUMNS)[number];

export const TASK_PRIORITIES = ["high", "medium", "low"] as const;

export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export interface Task {
  id: number;
  title: string;
  description: string;
  column: TaskColumn;
  priority: TaskPriority;
}

export interface TaskInput {
  title: string;
  description: string;
  column: TaskColumn;
  priority: TaskPriority;
}

export interface TaskUpdateInput {
  id: number;
  title: string;
  description: string;
  column: TaskColumn;
  priority: TaskPriority;
}

export interface FetchTasksParams {
  column: TaskColumn;
  page: number;
  search: string;
}

export interface TasksPage {
  items: Task[];
  totalCount: number;
  nextPage?: number;
}
