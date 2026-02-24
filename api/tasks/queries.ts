import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createTask,
  deleteTask,
  fetchTasksPage,
  updateTask,
} from "@/api/tasks/fetchers";
import type { TaskColumn, TaskInput, TaskUpdateInput } from "@/api/tasks/types";

const taskKeys = {
  all: ["tasks"] as const,
  list: (column: TaskColumn, search: string) =>
    [...taskKeys.all, "list", column, search] as const,
};

export function useInfiniteTasks(column: TaskColumn, search: string) {
  return useInfiniteQuery({
    queryKey: taskKeys.list(column, search),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      fetchTasksPage({
        column,
        page: pageParam,
        search,
      }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });
}

export function useCreateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: TaskInput) => createTask(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}

export function useUpdateTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: TaskUpdateInput) => updateTask(input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}

export function useDeleteTaskMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteTask(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: taskKeys.all });
    },
  });
}
