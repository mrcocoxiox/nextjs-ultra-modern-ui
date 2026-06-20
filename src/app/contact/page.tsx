"use client";

import * as React from "react";
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, MessageSquare } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [serverError, setServerError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors({});
    setServerError(null);

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    // Light client-side pre-validation
    const nextErrors: FieldErrors = {};
    if (payload.name.length < 2) nextErrors.name = "Please enter your name (2+ characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      nextErrors.email = "Please enter a valid email address.";
    if (payload.message.length < 10)
      nextErrors.message = "Message must be at least 10 characters.";
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json?.errors) {
          setErrors(json.errors);
          setStatus("idle");
          return;
        }
        throw new Error(json?.error || "Request failed");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }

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
                Contact
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Let&apos;s talk
              </h1>
              <p className="mt-4 text-muted-foreground">
                Questions about pricing, security, onboarding, or a custom
                enterprise rollout? Drop us a line — we usually reply within one
                business day.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-5">
              {/* Contact info */}
              <div className="space-y-4 lg:col-span-2">
                <Card className="bg-card/60">
                  <CardContent className="space-y-4 pt-6">
                    {[
                      {
                        icon: Mail,
                        title: "Email",
                        value: "hello@novadesk.app",
                        hint: "Best for general inquiries",
                      },
                      {
                        icon: MessageSquare,
                        title: "Live chat",
                        value: "Mon–Fri, 9am–6pm IST",
                        hint: "In-app chat for Pro customers",
                      },
                      {
                        icon: MapPin,
                        title: "Office",
                        value: "Bengaluru, India",
                        hint: "Remote-first, globally distributed",
                      },
                    ].map((c) => {
                      const Icon = c.icon;
                      return (
                        <div key={c.title} className="flex items-start gap-3">
                          <span className="grid size-10 place-items-center rounded-lg gradient-brand text-white">
                            <Icon className="size-4" />
                          </span>
                          <div>
                            <p className="text-sm font-medium">{c.title}</p>
                            <p className="text-sm text-foreground">{c.value}</p>
                            <p className="text-xs text-muted-foreground">
                              {c.hint}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
                <Card className="bg-card/60">
                  <CardContent className="pt-6">
                    <p className="text-sm font-medium">Response times</p>
                    <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                      <li className="flex items-center justify-between">
                        <span>Starter</span>
                        <span>Best-effort, community-first</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Pro</span>
                        <span>&lt; 1 business day</span>
                      </li>
                      <li className="flex items-center justify-between">
                        <span>Enterprise</span>
                        <span>&lt; 4 hours, 24×7</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Form */}
              <Card className="lg:col-span-3">
                <CardContent className="pt-6">
                  {status === "success" ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="grid size-14 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
                        <CheckCircle2 className="size-7" />
                      </div>
                      <p className="mt-4 text-lg font-semibold">
                        Thanks — we got your message
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        We&apos;ll get back to you within one business day.
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-6"
                        onClick={() => setStatus("idle")}
                      >
                        Send another message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={onSubmit} className="space-y-5" noValidate>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name">
                            Name <span className="text-rose-500">*</span>
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Ava Chen"
                            autoComplete="name"
                            aria-invalid={!!errors.name}
                            className={cn(errors.name && "border-rose-500/60")}
                          />
                          {errors.name && (
                            <p className="text-xs text-rose-500">{errors.name}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">
                            Email <span className="text-rose-500">*</span>
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="ava@company.com"
                            autoComplete="email"
                            aria-invalid={!!errors.email}
                            className={cn(errors.email && "border-rose-500/60")}
                          />
                          {errors.email && (
                            <p className="text-xs text-rose-500">{errors.email}</p>
                          )}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">
                          Message <span className="text-rose-500">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={6}
                          placeholder="Tell us what you're trying to do, your team size, and any deadlines."
                          aria-invalid={!!errors.message}
                          className={cn(errors.message && "border-rose-500/60")}
                        />
                        {errors.message && (
                          <p className="text-xs text-rose-500">{errors.message}</p>
                        )}
                      </div>

                      {serverError && (
                        <div className="flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-500/5 p-3 text-sm text-rose-500">
                          <AlertCircle className="mt-0.5 size-4 shrink-0" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3 pt-2">
                        <p className="text-xs text-muted-foreground">
                          By submitting you agree to our Privacy Policy.
                        </p>
                        <Button
                          type="submit"
                          disabled={status === "submitting"}
                          className="gradient-brand text-white"
                        >
                          <Send className="size-4" />
                          {status === "submitting" ? "Sending…" : "Send message"}
                        </Button>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
