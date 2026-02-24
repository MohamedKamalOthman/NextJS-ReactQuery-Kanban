"use client";
import AppsIcon from "@mui/icons-material/Apps";
import SearchIcon from "@mui/icons-material/Search";
import {
  Box,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useInfiniteTasks,
  useUpdateTaskMutation,
} from "@/api/tasks/queries";
import { TASK_COLUMNS } from "@/api/tasks";
import type { Task, TaskColumn, TaskPriority } from "@/api/tasks/types";
import { KanbanColumn } from "@/app/components/kanban/KanbanColumn";
import { TaskDialog } from "@/app/components/kanban/TaskDialog";
import type { TaskDialogMode } from "@/app/components/kanban/TaskDialog-types";

export function KanbanBoard() {
  const [searchInput, setSearchInput] = useState("");
  const search = useDeferredValue(searchInput.trim());

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<TaskDialogMode>("create");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultColumn, setDefaultColumn] = useState<TaskColumn>("backlog");

  const [deletedTask, setDeletedTask] = useState<Task | null>(null);

  const createTaskMutation = useCreateTaskMutation();
  const updateTaskMutation = useUpdateTaskMutation();
  const deleteTaskMutation = useDeleteTaskMutation();

  // Count tasks across all columns for header badge (4 fixed calls — safe per rules of hooks)
  const { data: backlogData } = useInfiniteTasks("backlog", search);
  const { data: inProgressData } = useInfiniteTasks("in_progress", search);
  const { data: reviewData } = useInfiniteTasks("review", search);
  const { data: doneData } = useInfiniteTasks("done", search);

  const totalCount = useMemo(() => {
    const backlogCount = backlogData?.pages[0]?.totalCount ?? 0;
    const inProgressCount = inProgressData?.pages[0]?.totalCount ?? 0;
    const reviewCount = reviewData?.pages[0]?.totalCount ?? 0;
    const doneCount = doneData?.pages[0]?.totalCount ?? 0;
    return backlogCount + inProgressCount + reviewCount + doneCount;
  }, [backlogData, inProgressData, reviewData, doneData]);

  function openCreateDialog(column: TaskColumn = "backlog") {
    setDialogMode("create");
    setEditingTask(null);
    setDefaultColumn(column);
    setDialogOpen(true);
  }

  function openEditDialog(task: Task) {
    setDialogMode("edit");
    setEditingTask(task);
    setDefaultColumn(task.column);
    setDialogOpen(true);
  }

  function closeDialog() {
    setDialogOpen(false);
  }

  async function handleSave(data: {
    title: string;
    description: string;
    column: TaskColumn;
    priority: TaskPriority;
  }) {
    if (dialogMode === "create") {
      await createTaskMutation.mutateAsync(data);
    } else if (editingTask) {
      await updateTaskMutation.mutateAsync({ id: editingTask.id, ...data });
    }
    closeDialog();
  }

  async function handleDelete(task: Task) {
    setDeletedTask(task);
    await deleteTaskMutation.mutateAsync(task.id);
  }

  const handleMoveTask = useCallback(
    (task: Task, targetColumn: TaskColumn) => {
      if (task.column === targetColumn) return;
      void updateTaskMutation.mutateAsync({
        id: task.id,
        title: task.title,
        description: task.description,
        column: targetColumn,
        priority: task.priority,
      });
    },
    [updateTaskMutation],
  );

  const isSubmitting =
    createTaskMutation.isPending ||
    updateTaskMutation.isPending ||
    deleteTaskMutation.isPending;

  return (
    <DndProvider backend={HTML5Backend}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9" }}>
        {/* header */}
        <Stack spacing={3}>
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
            borderBottom={1}
            borderColor="divider"
            p={2}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box
                sx={{
                  bgcolor: "#14216b",
                  borderRadius: 1.5,
                  p: 0.75,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <AppsIcon sx={{ color: "white", fontSize: 20 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={700}>
                  Kanban Board
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {totalCount} {totalCount !== 1 ? "tasks" : "task"}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <TextField
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search tasks…"
                size="small"
                sx={{
                  minWidth: 220,
                  bgcolor: "white",
                  borderRadius: 1,
                }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Stack>
          </Stack>

          {/* kanban columns */}
          <Box
            sx={{
              p: 2,
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(4, minmax(0, 1fr))",
              },
              gap: 2,
              alignItems: "start",
            }}
          >
            {TASK_COLUMNS.map((column) => (
              <KanbanColumn
                key={column}
                column={column}
                search={search}
                onAdd={openCreateDialog}
                onEdit={openEditDialog}
                onDelete={handleDelete}
                onMoveTask={handleMoveTask}
              />
            ))}
          </Box>
        </Stack>
      </Box>

      <TaskDialog
        open={dialogOpen}
        mode={dialogMode}
        task={editingTask}
        defaultColumn={defaultColumn}
        onClose={closeDialog}
        onSave={handleSave}
        isSubmitting={isSubmitting}
      />
    </DndProvider>
  );
}
