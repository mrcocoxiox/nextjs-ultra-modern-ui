import {
  LayoutDashboard,
  Kanban,
  Zap,
  ShieldCheck,
  LineChart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  kanban: Kanban,
  zap: Zap,
  "shield-check": ShieldCheck,
  "line-chart": LineChart,
  sparkles: Sparkles,
};

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Features
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your team needs.
            <span className="gradient-brand-text"> Nothing it doesn&apos;t.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            NovaDesk ships the building blocks of a high-performing team in a
            single, polished surface — so you can spend less time wiring tools
            together and more time shipping.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = iconMap[f.icon] ?? Sparkles;
            return (
              <div
                key={f.title}
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 size-32 rounded-full gradient-brand opacity-0 blur-2xl transition-opacity group-hover:opacity-20" />
                <div className="inline-flex size-11 items-center justify-center rounded-xl gradient-brand text-white shadow-sm">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
