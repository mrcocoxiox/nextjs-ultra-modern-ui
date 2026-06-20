import {
  CheckCircle2,
  CircleDashed,
  Clock,
  ListChecks,
  FolderKanban,
  Gauge,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkline } from "@/components/ui/custom/sparkline";
import { activities, kpis, projects, weeklyThroughput } from "@/lib/data";
import { ProjectStatusBadge } from "@/components/ui/custom/badges";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";

const iconFor: Record<string, LucideIcon> = {
  tasks: ListChecks,
  projects: FolderKanban,
  velocity: Gauge,
  completion: Target,
};

const maxThroughput = Math.max(...weeklyThroughput.map((d) => d.value));

export function DashboardView() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back, Ava</p>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Dashboard
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Last sync · {new Date().toLocaleString()}
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => {
          const Icon = iconFor[k.icon];
          const positive = k.trend === "up";
          return (
            <Card key={k.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {k.label}
                  </CardTitle>
                  <span className="grid size-8 place-items-center rounded-lg border bg-background">
                    <Icon className="size-4 text-primary" />
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold">{k.value}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-xs ${
                      positive ? "text-emerald-500" : "text-rose-500"
                    }`}
                  >
                    {positive ? (
                      <TrendingUp className="size-3" />
                    ) : (
                      <TrendingDown className="size-3" />
                    )}
                    {Math.abs(k.delta)}%
                  </span>
                </div>
                <div className="mt-3 h-9 text-primary">
                  <Sparkline
                    data={k.spark}
                    width={220}
                    height={36}
                    color="currentColor"
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Throughput + status */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Weekly throughput</CardTitle>
              <span className="text-xs text-muted-foreground">
                Tasks completed per day
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-3">
              {weeklyThroughput.map((d) => (
                <div
                  key={d.label}
                  className="group flex flex-1 flex-col items-center gap-2"
                >
                  <div className="relative flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md gradient-brand transition-all group-hover:opacity-100 opacity-85"
                      style={{ height: `${(d.value / maxThroughput) * 100}%` }}
                      title={`${d.value} tasks`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{d.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Task status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Done", count: 41, color: "bg-emerald-500", icon: CheckCircle2 },
              { label: "In progress", count: 23, color: "bg-fuchsia-500", icon: Clock },
              { label: "In review", count: 12, color: "bg-amber-500", icon: CircleDashed },
              { label: "To do", count: 24, color: "bg-zinc-400", icon: ListChecks },
            ].map((row) => {
              const Icon = row.icon;
              const total = 100;
              return (
                <div key={row.label}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="inline-flex items-center gap-2">
                      <Icon className={`size-3.5 ${row.color.replace("bg-", "text-")}`} />
                      {row.label}
                    </span>
                    <span className="text-muted-foreground">{row.count}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${row.color}`}
                      style={{ width: `${(row.count / total) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Projects + Activity */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active projects</CardTitle>
              <Link
                href="/projects"
                className="text-xs text-primary hover:underline"
              >
                View all
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {projects.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="rounded-xl border bg-card/40 p-4 transition-colors hover:bg-accent/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`size-2.5 rounded-full bg-gradient-to-br ${p.color}`}
                      />
                      <p className="truncate font-medium">{p.name}</p>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  <ProjectStatusBadge status={p.status} />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={p.progress} className="h-1.5" />
                  <span className="w-10 shrink-0 text-right text-xs text-muted-foreground">
                    {p.progress}%
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {p.tasks.done}/{p.tasks.total} tasks
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 max-h-[420px] overflow-y-auto scrollbar-slim pr-1">
              {activities.map((a) => (
                <li key={a.id} className="flex items-start gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback className="gradient-brand text-[10px] font-semibold text-white">
                      {a.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{a.actor}</span>{" "}
                      <span className="text-muted-foreground">{a.action}</span>{" "}
                      <span className="font-medium text-foreground/90">
                        {a.target}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">{a.timestamp}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
