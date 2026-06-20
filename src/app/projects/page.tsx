import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ProjectsView } from "@/components/dashboard/projects-view";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse, filter, and manage all NovaDesk projects in one place.",
};

export default function ProjectsPage() {
  return (
    <DashboardShell>
      <ProjectsView />
    </DashboardShell>
  );
}
