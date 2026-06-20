import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type {
  ProjectStatus,
  TaskPriority,
  TaskStatus,
} from "@/types";

const projectStatusMap: Record<
  ProjectStatus,
  { label: string; className: string }
> = {
  planning: {
    label: "Planning",
    className:
      "bg-amber-500/15 text-amber-500 border-amber-500/30",
  },
  active: {
    label: "Active",
    className:
      "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  },
  on_hold: {
    label: "On hold",
    className:
      "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  },
  completed: {
    label: "Completed",
    className:
      "bg-violet-500/15 text-violet-500 border-violet-500/30",
  },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const cfg = projectStatusMap[status];
  return (
    <Badge variant="outline" className={cn("rounded-full", cfg.className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {cfg.label}
    </Badge>
  );
}

const taskStatusMap: Record<
  TaskStatus,
  { label: string; className: string }
> = {
  todo: {
    label: "To do",
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-500/25",
  },
  in_progress: {
    label: "In progress",
    className:
      "bg-fuchsia-500/10 text-fuchsia-500 border-fuchsia-500/25",
  },
  review: {
    label: "In review",
    className:
      "bg-amber-500/10 text-amber-500 border-amber-500/25",
  },
  done: {
    label: "Done",
    className:
      "bg-emerald-500/10 text-emerald-500 border-emerald-500/25",
  },
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const cfg = taskStatusMap[status];
  return (
    <Badge variant="outline" className={cn("rounded-full", cfg.className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {cfg.label}
    </Badge>
  );
}

const priorityMap: Record<
  TaskPriority,
  { label: string; className: string }
> = {
  low: {
    label: "Low",
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-500/25",
  },
  medium: {
    label: "Medium",
    className: "bg-sky-500/10 text-sky-500 border-sky-500/25",
  },
  high: {
    label: "High",
    className: "bg-amber-500/10 text-amber-500 border-amber-500/25",
  },
  urgent: {
    label: "Urgent",
    className: "bg-rose-500/10 text-rose-500 border-rose-500/25",
  },
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const cfg = priorityMap[priority];
  return (
    <Badge variant="outline" className={cn("rounded-full", cfg.className)}>
      {cfg.label}
    </Badge>
  );
}
