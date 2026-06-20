import Link from "next/link";
import { Sparkles, Github, Twitter, Linkedin } from "lucide-react";
import { APP_NAME } from "@/lib/data";

const footerNav = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Projects", href: "/projects" },
  ],
  Company: [
    { label: "About", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/" },
    { label: "Blog", href: "/" },
  ],
  Resources: [
    { label: "Docs", href: "/" },
    { label: "API reference", href: "/api/health" },
    { label: "Status", href: "/" },
    { label: "Changelog", href: "/" },
  ],
  Legal: [
    { label: "Privacy", href: "/" },
    { label: "Terms", href: "/" },
    { label: "Security", href: "/" },
    { label: "DPA", href: "/" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-6">
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 font-semibold">
              <span className="grid size-8 place-items-center rounded-lg gradient-brand text-white">
                <Sparkles className="size-4" />
              </span>
              {APP_NAME}
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              The ultra-modern SaaS productivity dashboard for teams that ship fast
              and stay aligned.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://github.com"
                aria-label="GitHub"
                className="grid size-9 place-items-center rounded-md border text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors"
              >
                <Github className="size-4" />
              </a>
              <a
                href="https://twitter.com"
                aria-label="Twitter"
                className="grid size-9 place-items-center rounded-md border text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors"
              >
                <Twitter className="size-4" />
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="grid size-9 place-items-center rounded-md border text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors"
              >
                <Linkedin className="size-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerNav).map(([title, links]) => (
            <div key={title} className="space-y-3">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <ul className="space-y-2 text-sm">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
