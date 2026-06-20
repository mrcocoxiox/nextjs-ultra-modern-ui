import { Compass, Cog, Rocket } from "lucide-react";

const steps = [
  {
    icon: Compass,
    title: "Plan with clarity",
    description:
      "Capture goals, break them into milestones, and map them to projects. Drag-and-drop prioritization keeps the next two weeks obvious.",
    points: [
      "Roadmaps with milestones",
      "Drag-and-drop prioritization",
      "Auto-rollup of progress",
    ],
  },
  {
    icon: Cog,
    title: "Build with momentum",
    description:
      "Task boards, list views, and automation rules remove the busywork. Comments, mentions, and status updates stay in one thread.",
    points: [
      "List, board, and timeline views",
      "Automation rules engine",
      "Threaded comments & mentions",
    ],
  },
  {
    icon: Rocket,
    title: "Ship with confidence",
    description:
      "Real-time KPIs, velocity trends, and on-time completion tell you when to ship and when to course-correct — without status meetings.",
    points: [
      "Live KPI dashboards",
      "Velocity & cycle time trends",
      "On-time completion alerts",
    ],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            From idea to shipped, in three motions
          </h2>
          <p className="mt-4 text-muted-foreground">
            A simple, fast loop that scales from a solo side project to a
            200-person engineering org.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="relative rounded-2xl border bg-card p-6"
              >
                <div className="absolute -top-3 left-6 inline-flex items-center gap-2 rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  Step {i + 1}
                </div>
                <div className="inline-flex size-11 items-center justify-center rounded-xl border bg-background text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {s.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 rounded-full gradient-brand" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
