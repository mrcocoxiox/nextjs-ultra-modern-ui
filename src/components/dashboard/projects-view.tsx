"use client";

import * as React from "react";
import Link from "next/link";
import { Filter, Plus, Search, Users } from "lucide-react";
import type { ProjectStatus } from "@/types";
import { projects } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectStatusBadge } from "@/components/ui/custom/badges";
import { cn } from "@/lib/utils";

const statusFilters: { value: ProjectStatus | "all"; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "planning", label: "Planning" },
  { value: "active", label: "Active" },
  { value: "on_hold", label: "On hold" },
  { value: "completed", label: "Completed" },
];

export function ProjectsView() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<ProjectStatus | "all">("all");

  const filtered = projects.filter((p) => {
    if (status !== "all" && p.status !== status) return false;
    if (query) {
      const q = query.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.lead.name.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Projects
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {filtered.length} of {projects.length} projects shown
          </p>
        </div>
        <Button className="gradient-brand text-white">
          <Plus className="size-4" />
          New project
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects by name, lead, or description"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="size-4 text-muted-foreground" />
          <Select
            value={status}
            onValueChange={(v) => setStatus(v as ProjectStatus | "all")}
          >
            <SelectTrigger className="w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusFilters.map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState query={query} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <Card
              key={p.id}
              className="group relative overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40"
            >
              <div
                className={cn(
                  "h-1.5 w-full bg-gradient-to-r",
                  p.color
                )}
              />
              <CardContent className="space-y-4 pt-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/projects#${p.id}`}
                      className="font-semibold hover:text-primary transition-colors"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  <ProjectStatusBadge status={p.status} />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{p.progress}%</span>
                  </div>
                  <Progress value={p.progress} className="h-1.5" />
                </div>

                <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-3.5" />
                    {p.members} members
                  </span>
                  <span>
                    {p.tasks.done}/{p.tasks.total} tasks
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-5 grid place-items-center rounded-full gradient-brand text-[9px] font-semibold text-white">
                      {p.lead.initials}
                    </span>
                    {p.lead.name.split(" ")[0]}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ query }: { query: string }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16 text-center">
        <div className="grid size-12 place-items-center rounded-full border bg-muted/40">
          <Search className="size-5 text-muted-foreground" />
        </div>
        <p className="mt-4 text-sm font-medium">No projects found</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {query
            ? `Nothing matched "${query}". Try a different search.`
            : "Try a different filter."}
        </p>
      </CardContent>
    </Card>
  );
}
