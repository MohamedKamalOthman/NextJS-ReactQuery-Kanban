"use client";

import AddIcon from "@mui/icons-material/Add";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useRef } from "react";
import { useDrop } from "react-dnd";

import { useInfiniteTasks } from "@/api/tasks/queries";
import type {
  KanbanColumnProps,
  KanbanDragItem,
} from "@/app/components/kanban/KanbanBoard-types";
import {
  COLUMN_COLORS,
  COLUMN_LABELS,
  DND_ITEM_TYPE,
} from "@/app/components/kanban/constants";
import { KanbanItem } from "@/app/components/kanban/KanbanItem";

export function KanbanColumn({
  column,
  search,
  onAdd,
  onEdit,
  onDelete,
  onMoveTask,
}: KanbanColumnProps) {
  const [, drop] = useDrop(
    () => ({
      accept: DND_ITEM_TYPE,
      drop: (item: KanbanDragItem) => {
        onMoveTask(item.task, column);
      },
    }),
    [column, onMoveTask],
  );

  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteTasks(column, search);

  const tasks = useMemo(
    () => data?.pages.flatMap((page) => page.items) ?? [],
    [data],
  );
  const totalCount = useMemo(() => data?.pages[0]?.totalCount ?? 0, [data]);

  const scrollRootRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!scrollRootRef.current || !sentinelRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry?.isIntersecting || !hasNextPage || isFetchingNextPage)
          return;
        void fetchNextPage();
      },
      { root: scrollRootRef.current, rootMargin: "120px" },
    );

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, tasks.length]);

  const color = COLUMN_COLORS[column];

  return (
    <div
      ref={(node) => {
        void drop(node);
      }}
    >
      <Paper
        elevation={0}
        sx={{
          bgcolor: "#f8fafc",
          border: "1px solid",
          borderColor: "#e2e8f0",
          borderRadius: 2,
          p: 2,
          height: "80vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Column header */}
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: color,
              flexShrink: 0,
            }}
          />
          <Typography
            variant="caption"
            fontWeight={700}
            letterSpacing={0.8}
            sx={{ color: "text.primary", flex: 1 }}
          >
            {COLUMN_LABELS[column]}
          </Typography>
          <Box
            sx={{
              bgcolor: `${color}22`,
              color,
              borderRadius: "50%",
              width: 22,
              height: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {totalCount}
          </Box>
        </Stack>

        {/* Task list */}
        <Box
          ref={scrollRootRef}
          sx={{ flex: 1, overflowY: "auto", pr: 0.5, mb: 1 }}
        >
          <Stack spacing={1.5}>
            {tasks.map((task) => (
              <KanbanItem
                key={task.id}
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}

            {!isLoading && tasks.length === 0 && (
              <Typography
                variant="body2"
                color="text.disabled"
                sx={{ py: 2, textAlign: "center" }}
              >
                No tasks
              </Typography>
            )}

            {isLoading && (
              <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
                <CircularProgress size={22} />
              </Box>
            )}

            {isError && (
              <Typography variant="body2" color="error">
                {(error as Error).message || "Failed to load tasks."}
              </Typography>
            )}

            <Box ref={sentinelRef} sx={{ height: 1 }} />
          </Stack>
        </Box>

        {/* Add task button */}
        <Button
          startIcon={<AddIcon />}
          onClick={() => onAdd(column)}
          size="small"
          fullWidth
          sx={{
            mt: "auto",
            color: "text.secondary",
            justifyContent: "center",
            border: "1px dashed",
            borderColor: "text.disabled",
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { bgcolor: "#e2e8f0", color: "text.primary" },
          }}
        >
          Add task
        </Button>
      </Paper>
    </div>
  );
}
