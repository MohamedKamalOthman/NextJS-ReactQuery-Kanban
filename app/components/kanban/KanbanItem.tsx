"use client";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import {
  Box,
  Card,
  CardContent,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useDrag } from "react-dnd";

import type { KanbanItemProps } from "@/app/components/kanban/KanbanBoard-types";
import {
  DND_ITEM_TYPE,
  PRIORITY_CONFIG,
} from "@/app/components/kanban/constants";

export function KanbanItem({ task, onEdit, onDelete }: KanbanItemProps) {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: DND_ITEM_TYPE,
      item: { task },
      collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    }),
    [task],
  );

  const priority = PRIORITY_CONFIG[task.priority];

  return (
    <div
      ref={(node) => {
        void drag(node);
      }}
      style={{ opacity: isDragging ? 0.4 : 1, cursor: "grab" }}
    >
      <Card
        elevation={0}
        sx={{
          bgcolor: "white",
          border: "1px solid",
          borderColor: "#e2e8f0",
          borderRadius: 1.5,
          "&:hover": {
            borderColor: "#cbd5e1",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          },
          transition: "border-color 0.15s, box-shadow 0.15s",
        }}
      >
        <CardContent sx={{ p: "14px !important" }}>
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{ mb: 0.5, lineHeight: 1.4 }}
          >
            {task.title}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mb: 1.5, lineHeight: 1.4 }}
          >
            {task.description}
          </Typography>

          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            {/* Priority badge */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                px: 1,
                py: 0.25,
                borderRadius: 0.75,
                bgcolor: priority.bg,
                color: priority.color,
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 0.5,
                textTransform: "uppercase",
              }}
            >
              {priority.label}
            </Box>

            {/* Action buttons */}
            <Stack direction="row" spacing={0}>
              <IconButton
                size="small"
                onClick={() => onEdit(task)}
                sx={{
                  color: "text.disabled",
                  "&:hover": { color: "text.primary" },
                  p: 0.5,
                }}
              >
                <EditOutlinedIcon sx={{ fontSize: 15 }} />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => onDelete(task)}
                sx={{
                  color: "text.disabled",
                  "&:hover": { color: "error.main" },
                  p: 0.5,
                }}
              >
                <DeleteOutlineIcon sx={{ fontSize: 15 }} />
              </IconButton>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </div>
  );
}
