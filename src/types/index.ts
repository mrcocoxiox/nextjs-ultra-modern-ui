// Domain types shared across the NovaDesk app.

export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type ProjectStatus = "planning" | "active" | "on_hold" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: {
    name: string;
    initials: string;
  };
  project: string;
  dueDate: string; // ISO date
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number; // 0..100
  lead: {
    name: string;
    initials: string;
  };
  members: number;
  dueDate: string; // ISO date
  color: string; // tailwind gradient class fragment
  tasks: {
    total: number;
    done: number;
  };
}

export interface Activity {
  id: string;
  actor: string;
  initials: string;
  action: string;
  target: string;
  timestamp: string; // human-readable
  kind: "comment" | "task" | "project" | "mention" | "deploy";
}

export interface Kpi {
  id: string;
  label: string;
  value: string;
  delta: number; // percentage change
  trend: "up" | "down";
  icon: "tasks" | "projects" | "velocity" | "completion";
  spark: number[]; // sparkline values
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  email: string;
  status: "online" | "away" | "offline";
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
