import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { TasksView } from "@/components/dashboard/tasks-view";

export const metadata: Metadata = {
  title: "Tasks",
  description: "Filter, search, and triage all tasks across your projects.",
};

export default function TasksPage() {
  return (
    <DashboardShell>
      <TasksView />
    </DashboardShell>
  );
}
