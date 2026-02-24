"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";
import { useState } from "react";

import { TASK_COLUMNS, TASK_PRIORITIES } from "@/api/tasks";
import type { TaskColumn, TaskPriority } from "@/api/tasks/types";
import {
  COLUMN_LABELS,
  PRIORITY_CONFIG,
} from "@/app/components/kanban/constants";
import type {
  TaskDialogProps,
  FormState,
} from "@/app/components/kanban/TaskDialog-types";

function getInitialFormState(props: TaskDialogProps): FormState {
  if (props.mode === "edit" && props.task) {
    return {
      title: props.task.title,
      description: props.task.description,
      column: props.task.column,
      priority: props.task.priority,
    };
  }
  return {
    title: "",
    description: "",
    column: props.defaultColumn ?? "backlog",
    priority: "medium",
  };
}

function TaskDialogForm({
  mode,
  task,
  defaultColumn,
  onClose,
  onSave,
  isSubmitting,
}: Omit<TaskDialogProps, "open">) {
  const [formState, setFormState] = useState<FormState>(() =>
    getInitialFormState({
      open: true,
      mode,
      task,
      defaultColumn,
      onClose,
      onSave,
      isSubmitting,
    }),
  );

  function handleSubmit() {
    if (!formState.title.trim()) return;
    onSave({
      title: formState.title.trim(),
      description: formState.description.trim(),
      column: formState.column,
      priority: formState.priority,
    });
  }

  return (
    <>
      <DialogTitle>
        {mode === "create" ? "Create Task" : "Edit Task"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Title"
            value={formState.title}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, title: e.target.value }))
            }
            required
            fullWidth
          />

          <TextField
            label="Description"
            value={formState.description}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, description: e.target.value }))
            }
            multiline
            minRows={3}
            fullWidth
          />

          <Stack direction="row" spacing={2}>
            <TextField
              select
              label="Column"
              value={formState.column}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  column: e.target.value as TaskColumn,
                }))
              }
              fullWidth
            >
              {TASK_COLUMNS.map((col) => (
                <MenuItem key={col} value={col}>
                  {COLUMN_LABELS[col]}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Priority"
              value={formState.priority}
              onChange={(e) =>
                setFormState((prev) => ({
                  ...prev,
                  priority: e.target.value as TaskPriority,
                }))
              }
              fullWidth
            >
              {TASK_PRIORITIES.map((p) => (
                <MenuItem key={p} value={p}>
                  {PRIORITY_CONFIG[p].label}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting || !formState.title.trim()}
        >
          {mode === "create" ? "Create" : "Save"}
        </Button>
      </DialogActions>
    </>
  );
}

export function TaskDialog({
  open,
  mode,
  task,
  defaultColumn,
  onClose,
  onSave,
  isSubmitting,
}: TaskDialogProps) {
  const dialogKey = open
    ? `${mode}-${task?.id ?? "new"}-${defaultColumn ?? ""}`
    : "closed";

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      {open && (
        <TaskDialogForm
          key={dialogKey}
          mode={mode}
          task={task}
          defaultColumn={defaultColumn}
          onClose={onClose}
          onSave={onSave}
          isSubmitting={isSubmitting}
        />
      )}
    </Dialog>
  );
}
