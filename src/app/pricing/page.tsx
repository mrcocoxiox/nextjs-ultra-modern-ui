import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pricingPlans, faqs } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for solo builders, growing teams, and enterprises.",
};

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-grid mask-radial-faded opacity-50" />
            <div className="absolute -top-32 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full gradient-brand opacity-20 blur-3xl" />
          </div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Pricing
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Pricing that scales with you,
                <span className="gradient-brand-text"> not against you</span>
              </h1>
              <p className="mt-4 text-muted-foreground">
                Start free on Starter. Upgrade when you need more. Cancel any
                time, no questions asked.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    "relative flex flex-col rounded-2xl border bg-card p-6 transition-all",
                    plan.highlighted
                      ? "border-primary/60 shadow-xl lg:-translate-y-2"
                      : "hover:border-primary/40"
                  )}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-brand px-3 py-1 text-xs font-medium text-white shadow">
                      Most popular
                    </div>
                  )}
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    {plan.name}
                  </p>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {plan.cadence}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {plan.tagline}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <span className="mt-0.5 grid size-4 place-items-center rounded-full gradient-brand text-white">
                          <Check className="size-3" />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-2">
                    <Button
                      asChild
                      className={cn(
                        "w-full",
                        plan.highlighted
                          ? "gradient-brand text-white"
                          : "bg-background text-foreground border hover:bg-accent/40"
                      )}
                      variant={plan.highlighted ? "default" : "outline"}
                    >
                      <Link href="/dashboard">
                        {plan.cta}
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature comparison */}
            <div className="mt-20">
              <h2 className="text-center text-2xl font-bold tracking-tight">
                Compare plans
              </h2>
              <div className="mt-8 overflow-x-auto rounded-2xl border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/30">
                      <th className="p-4 text-left font-medium">Feature</th>
                      <th className="p-4 text-center font-medium">Starter</th>
                      <th className="p-4 text-center font-medium text-primary">
                        Pro
                      </th>
                      <th className="p-4 text-center font-medium">Enterprise</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {[
                      { label: "Projects", values: ["3", "Unlimited", "Unlimited"] },
                      { label: "Team members", values: ["2", "25", "Unlimited"] },
                      { label: "Activity history", values: ["7 days", "1 year", "Unlimited"] },
                      { label: "Advanced analytics", values: [false, true, true] },
                      { label: "Automation rules", values: [false, true, true] },
                      { label: "SSO / SAML", values: [false, true, true] },
                      { label: "SCIM provisioning", values: [false, false, true] },
                      { label: "Audit logs", values: [false, false, true] },
                      { label: "Uptime SLA", values: ["—", "99.9%", "99.99%"] },
                      { label: "Support", values: ["Community", "Priority email", "Dedicated CSM"] },
                    ].map((row) => (
                      <tr key={row.label} className="hover:bg-muted/20">
                        <td className="p-4 font-medium">{row.label}</td>
                        {row.values.map((v, i) => (
                          <td key={i} className="p-4 text-center text-muted-foreground">
                            {typeof v === "boolean" ? (
                              v ? (
                                <Check className="mx-auto size-4 text-emerald-500" />
                              ) : (
                                <span className="text-muted-foreground/40">—</span>
                              )
                            ) : (
                              v
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-20">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-2xl font-bold tracking-tight">
                  Frequently asked questions
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Can&apos;t find what you&apos;re looking for?{" "}
                  <Link href="/contact" className="text-primary hover:underline">
                    Talk to our team
                  </Link>
                  .
                </p>
              </div>
              <div className="mx-auto mt-8 max-w-3xl">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger className="text-left">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
