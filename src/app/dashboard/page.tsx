import type { Metadata } from "next";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "KPIs, throughput, active projects, and recent activity on the NovaDesk dashboard.",
};

export default function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardView />
    </DashboardShell>
  );
}
