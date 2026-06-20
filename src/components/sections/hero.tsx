import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  PlayCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial-faded opacity-60" />
        <div className="absolute -top-40 left-1/2 -z-10 h-[480px] w-[640px] -translate-x-1/2 rounded-full gradient-brand opacity-25 blur-3xl" />
        <div className="absolute top-32 -right-20 h-[320px] w-[320px] rounded-full gradient-accent opacity-20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur animate-fade-up">
            <Sparkles className="size-3.5 text-primary" />
            <span>New: AI-assisted triage is live</span>
            <span className="text-foreground/40">•</span>
            <Link href="/pricing" className="text-primary hover:underline">
              See what&apos;s new
            </Link>
          </div>

          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl animate-fade-up">
            The productivity dashboard your team
            <span className="block gradient-brand-text">actually wants to open</span>
          </h1>

          <p
            className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg animate-fade-up"
            style={{ animationDelay: "80ms" }}
          >
            NovaDesk brings projects, tasks, KPIs, and team activity into one
            ultra-modern surface. Plan the week, ship the work, and see the
            impact — without the tab juggling.
          </p>

          <div
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <Button asChild size="lg" className="gradient-brand text-white glow-brand">
              <Link href="/dashboard">
                Open the dashboard
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/#how-it-works">
                <PlayCircle className="size-4" />
                Watch the 2-minute tour
              </Link>
            </Button>
          </div>

          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" />
              No credit card required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" />
              Free Starter plan forever
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-3.5 text-emerald-500" />
              Cancel any time
            </span>
          </div>

          <div
            className="mt-10 flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p>
              Trusted by <span className="font-medium text-foreground">12,000+</span> teams worldwide
            </p>
          </div>
        </div>

        {/* Hero mock dashboard preview */}
        <div
          className="relative mx-auto mt-16 max-w-5xl animate-fade-up"
          style={{ animationDelay: "400ms" }}
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl gradient-brand opacity-20 blur-2xl" />
          <div className="overflow-hidden rounded-2xl border bg-card shadow-2xl">
            <div className="flex items-center gap-1.5 border-b px-4 py-3">
              <span className="size-3 rounded-full bg-rose-400/70" />
              <span className="size-3 rounded-full bg-amber-400/70" />
              <span className="size-3 rounded-full bg-emerald-400/70" />
              <div className="ml-3 hidden text-xs text-muted-foreground sm:block">
                novadesk.app/dashboard
              </div>
            </div>
            <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-3">
              {[
                { label: "Active tasks", value: "128", delta: "+12%" },
                { label: "Team velocity", value: "92 pts", delta: "+8%" },
                { label: "On-time", value: "94%", delta: "-2%" },
              ].map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl border bg-background/60 p-4"
                >
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                  <p className="mt-1 text-2xl font-semibold">{k.value}</p>
                  <p className="mt-1 text-xs text-emerald-500">{k.delta} vs last week</p>
                </div>
              ))}
              <div className="rounded-xl border bg-background/60 p-4 md:col-span-2">
                <p className="text-xs text-muted-foreground">Weekly throughput</p>
                <div className="mt-3 flex h-24 items-end gap-2">
                  {[14, 22, 18, 27, 31, 9, 6].map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t gradient-brand opacity-80"
                      style={{ height: `${(v / 31) * 100}%` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl border bg-background/60 p-4">
                <p className="text-xs text-muted-foreground">Recent activity</p>
                <ul className="mt-2 space-y-2 text-xs">
                  <li>
                    <span className="font-medium">Ava</span> merged #482
                  </li>
                  <li>
                    <span className="font-medium">Sara</span> deployed api-v2
                  </li>
                  <li>
                    <span className="font-medium">Ravi</span> opened #501
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
