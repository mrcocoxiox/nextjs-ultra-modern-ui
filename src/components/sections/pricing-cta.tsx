import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PricingCta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border gradient-brand p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute -top-20 -right-10 size-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 size-64 rounded-full bg-white/10 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-white">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to give your team a shared heartbeat?
              </h2>
              <p className="mt-4 text-white/85">
                Start free on Starter, or kick the tires on Pro with a 14-day
                trial. No credit card required, no lock-in, no fine print.
              </p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
                {[
                  "Unlimited tasks on every plan",
                  "Cancel any time",
                  "SOC 2 Type II compliant",
                ].map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-4" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Link href="/dashboard">
                  Open the dashboard
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/pricing">Compare plans</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
