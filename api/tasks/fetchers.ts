import { TASKS_PAGE_SIZE } from "@/api/tasks";
import type {
  FetchTasksParams,
  Task,
  TaskInput,
  TaskUpdateInput,
  TasksPage,
} from "@/api/tasks/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("Missing NEXT_PUBLIC_API_BASE_URL in .env");
}

export async function fetchTasksPage({
  column,
  page,
  search,
}: FetchTasksParams): Promise<TasksPage> {
  const params = new URLSearchParams();
  params.set("column", column);
  params.set("_page", String(page));
  params.set("_per_page", String(TASKS_PAGE_SIZE));
  if (search.trim().length > 0) {
    params.set("q", search.trim());
  }

  const response = await fetch(`${API_BASE_URL}/tasks?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch tasks");
  }

  const payload = (await response.json()) as unknown;
  const items = payload as Task[];
  const totalCount = Number(response.headers.get("x-total-count")) ?? 0;

  const hasMore = page * TASKS_PAGE_SIZE < totalCount;

  return {
    items,
    totalCount,
    nextPage: hasMore ? page + 1 : undefined,
  };
}

export async function createTask(input: TaskInput): Promise<Task> {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    throw new Error("Failed to create task");
  }

  return (await response.json()) as Task;
}

export async function updateTask(input: TaskUpdateInput): Promise<Task> {
  const response = await fetch(`${API_BASE_URL}/tasks/${input.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: input.title,
      description: input.description,
      column: input.column,
      priority: input.priority,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update task");
  }

  return (await response.json()) as Task;
}

export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete task");
  }
}
