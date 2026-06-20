import type {
  Activity,
  Kpi,
  PricingPlan,
  Project,
  Task,
  TeamMember,
  Testimonial,
} from "@/types";

export const APP_NAME = "NovaDesk";

export const kpis: Kpi[] = [
  {
    id: "kpi-tasks",
    label: "Active tasks",
    value: "128",
    delta: 12.5,
    trend: "up",
    icon: "tasks",
    spark: [12, 18, 15, 22, 19, 28, 31, 35, 33, 42],
  },
  {
    id: "kpi-projects",
    label: "Live projects",
    value: "14",
    delta: 4.2,
    trend: "up",
    icon: "projects",
    spark: [4, 6, 5, 8, 9, 10, 9, 11, 12, 14],
  },
  {
    id: "kpi-velocity",
    label: "Team velocity",
    value: "92 pts",
    delta: 8.1,
    trend: "up",
    icon: "velocity",
    spark: [40, 52, 48, 61, 67, 72, 80, 78, 86, 92],
  },
  {
    id: "kpi-completion",
    label: "On-time completion",
    value: "94%",
    delta: -2.4,
    trend: "down",
    icon: "completion",
    spark: [88, 91, 89, 93, 96, 94, 92, 95, 93, 94],
  },
];

export const projects: Project[] = [
  {
    id: "p-nova-web",
    name: "NovaDesk Web App",
    description:
      "Next-gen marketing site and dashboard redesign with a focus on performance and accessibility.",
    status: "active",
    progress: 72,
    lead: { name: "Ava Chen", initials: "AC" },
    members: 6,
    dueDate: "2026-07-18",
    color: "from-fuchsia-500 to-violet-500",
    tasks: { total: 48, done: 34 },
  },
  {
    id: "p-mobile",
    name: "NovaDesk Mobile",
    description:
      "iOS and Android companion app for on-the-go task triage and notifications.",
    status: "planning",
    progress: 18,
    lead: { name: "Ravi Patel", initials: "RP" },
    members: 4,
    dueDate: "2026-09-30",
    color: "from-emerald-500 to-teal-500",
    tasks: { total: 30, done: 5 },
  },
  {
    id: "p-api",
    name: "Public API v2",
    description:
      "Versioned REST + webhook platform with rate limiting, OAuth, and SDKs in 4 languages.",
    status: "active",
    progress: 54,
    lead: { name: "Sara Müller", initials: "SM" },
    members: 5,
    dueDate: "2026-08-12",
    color: "from-amber-500 to-orange-500",
    tasks: { total: 62, done: 33 },
  },
  {
    id: "p-design-system",
    name: "Design System 2.0",
    description:
      "Unified component library, design tokens, and documentation across all product surfaces.",
    status: "on_hold",
    progress: 40,
    lead: { name: "Diego Ruiz", initials: "DR" },
    members: 3,
    dueDate: "2026-10-05",
    color: "from-rose-500 to-pink-500",
    tasks: { total: 25, done: 10 },
  },
  {
    id: "p-billing",
    name: "Billing & Plans",
    description:
      "Stripe-backed subscriptions, metered billing, invoices, and self-serve plan management.",
    status: "completed",
    progress: 100,
    lead: { name: "Ava Chen", initials: "AC" },
    members: 4,
    dueDate: "2026-06-01",
    color: "from-violet-500 to-purple-500",
    tasks: { total: 38, done: 38 },
  },
  {
    id: "p-analytics",
    name: "Insights Analytics",
    description:
      "Real-time product analytics with funnel, retention, and cohort reports built in-house.",
    status: "active",
    progress: 61,
    lead: { name: "Sara Müller", initials: "SM" },
    members: 5,
    dueDate: "2026-08-28",
    color: "from-cyan-500 to-sky-500",
    tasks: { total: 54, done: 33 },
  },
];

export const tasks: Task[] = [
  {
    id: "t-101",
    title: "Wire up dark/light theme toggle across dashboard",
    description: "Use next-themes; ensure SSR-safe hydration.",
    status: "in_progress",
    priority: "high",
    assignee: { name: "Ava Chen", initials: "AC" },
    project: "NovaDesk Web App",
    dueDate: "2026-06-22",
    tags: ["frontend", "ui"],
  },
  {
    id: "t-102",
    title: "Implement /api/contact with zod validation",
    description: "Validate payload, return safe JSON, do not send real email.",
    status: "todo",
    priority: "medium",
    assignee: { name: "Ravi Patel", initials: "RP" },
    project: "NovaDesk Web App",
    dueDate: "2026-06-24",
    tags: ["backend", "api"],
  },
  {
    id: "t-103",
    title: "Design pricing page with feature comparison",
    description: "Three tiers plus FAQ; highlight middle plan.",
    status: "review",
    priority: "high",
    assignee: { name: "Diego Ruiz", initials: "DR" },
    project: "NovaDesk Web App",
    dueDate: "2026-06-21",
    tags: ["design", "marketing"],
  },
  {
    id: "t-104",
    title: "Set up CI pipeline with lint + build checks",
    description: "Use GitHub Actions; fail fast on type errors.",
    status: "todo",
    priority: "urgent",
    assignee: { name: "Sara Müller", initials: "SM" },
    project: "Public API v2",
    dueDate: "2026-06-20",
    tags: ["devops", "ci"],
  },
  {
    id: "t-105",
    title: "Migrate legacy /api/tasks endpoint to App Router",
    description: "Preserve response shape; add typed handlers.",
    status: "done",
    priority: "low",
    assignee: { name: "Ravi Patel", initials: "RP" },
    project: "Public API v2",
    dueDate: "2026-06-15",
    tags: ["backend", "migration"],
  },
  {
    id: "t-106",
    title: "Polish empty states for projects page",
    description: "Add illustration copy and CTA when no projects exist.",
    status: "todo",
    priority: "low",
    assignee: { name: "Diego Ruiz", initials: "DR" },
    project: "Design System 2.0",
    dueDate: "2026-06-26",
    tags: ["ux", "ui"],
  },
  {
    id: "t-107",
    title: "Optimize dashboard chart rendering performance",
    description: "Memoize series; defer heavy ticks to idle callbacks.",
    status: "in_progress",
    priority: "medium",
    assignee: { name: "Ava Chen", initials: "AC" },
    project: "Insights Analytics",
    dueDate: "2026-06-30",
    tags: ["performance", "charts"],
  },
  {
    id: "t-108",
    title: "Write README and onboarding docs",
    description: "Include install, dev, build, deploy, and API sections.",
    status: "review",
    priority: "medium",
    assignee: { name: "Sara Müller", initials: "SM" },
    project: "NovaDesk Web App",
    dueDate: "2026-06-23",
    tags: ["docs"],
  },
  {
    id: "t-109",
    title: "Add keyboard shortcut for command palette",
    description: "⌘K to open; arrow keys to navigate; Enter to run.",
    status: "todo",
    priority: "high",
    assignee: { name: "Diego Ruiz", initials: "DR" },
    project: "Design System 2.0",
    dueDate: "2026-07-02",
    tags: ["a11y", "ui"],
  },
  {
    id: "t-110",
    title: "Stabilize Stripe webhook signature handling",
    description: "Verify signature; replay-attack protection; idempotency.",
    status: "done",
    priority: "urgent",
    assignee: { name: "Ava Chen", initials: "AC" },
    project: "Billing & Plans",
    dueDate: "2026-05-30",
    tags: ["backend", "billing", "security"],
  },
];

export const activities: Activity[] = [
  {
    id: "a-1",
    actor: "Ava Chen",
    initials: "AC",
    action: "merged pull request",
    target: "#482 · theme toggle",
    timestamp: "12 minutes ago",
    kind: "task",
  },
  {
    id: "a-2",
    actor: "Sara Müller",
    initials: "SM",
    action: "deployed",
    target: "api-v2 to production",
    timestamp: "1 hour ago",
    kind: "deploy",
  },
  {
    id: "a-3",
    actor: "Ravi Patel",
    initials: "RP",
    action: "opened",
    target: "task #501 · zod validation",
    timestamp: "2 hours ago",
    kind: "task",
  },
  {
    id: "a-4",
    actor: "Diego Ruiz",
    initials: "DR",
    action: "commented on",
    target: "Design System 2.0",
    timestamp: "3 hours ago",
    kind: "comment",
  },
  {
    id: "a-5",
    actor: "Ava Chen",
    initials: "AC",
    action: "mentioned you in",
    target: "Insights Analytics",
    timestamp: "5 hours ago",
    kind: "mention",
  },
  {
    id: "a-6",
    actor: "Sara Müller",
    initials: "SM",
    action: "moved project to",
    target: "Active · Public API v2",
    timestamp: "Yesterday",
    kind: "project",
  },
];

export const team: TeamMember[] = [
  {
    id: "u-1",
    name: "Ava Chen",
    role: "Staff Engineer",
    initials: "AC",
    email: "ava@novadesk.app",
    status: "online",
  },
  {
    id: "u-2",
    name: "Ravi Patel",
    role: "Backend Engineer",
    initials: "RP",
    email: "ravi@novadesk.app",
    status: "online",
  },
  {
    id: "u-3",
    name: "Sara Müller",
    role: "Tech Lead",
    initials: "SM",
    email: "sara@novadesk.app",
    status: "away",
  },
  {
    id: "u-4",
    name: "Diego Ruiz",
    role: "Product Designer",
    initials: "DR",
    email: "diego@novadesk.app",
    status: "offline",
  },
  {
    id: "u-5",
    name: "Mia Tanaka",
    role: "Engineering Manager",
    initials: "MT",
    email: "mia@novadesk.app",
    status: "online",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    cadence: "free forever",
    tagline: "For solo builders shipping their first side project.",
    features: [
      "Up to 3 projects",
      "Unlimited tasks",
      "2 team members",
      "7-day activity history",
      "Community support",
    ],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$24",
    cadence: "per user / month",
    tagline: "For growing teams that need velocity and clarity.",
    features: [
      "Unlimited projects",
      "Advanced analytics & KPIs",
      "Up to 25 team members",
      "Custom workflows & automation",
      "Priority email support",
      "SSO & SAML",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    cadence: "annual contract",
    tagline: "For organizations that need scale, control, and SLAs.",
    features: [
      "Everything in Pro",
      "Unlimited team members",
      "Dedicated success manager",
      "99.99% uptime SLA",
      "Custom data residency",
      "Audit logs & SCIM",
    ],
    cta: "Talk to sales",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "ts-1",
    quote:
      "NovaDesk replaced three tools for us. The dashboard is the first thing I open every morning — it just feels fast.",
    author: "Priya Nair",
    role: "VP Engineering, Lumio",
    initials: "PN",
  },
  {
    id: "ts-2",
    quote:
      "The KPI cards and activity feed give our team a shared heartbeat. We ship more, status-meet less.",
    author: "Tom Becker",
    role: "Founder, Plotline",
    initials: "TB",
  },
  {
    id: "ts-3",
    quote:
      "Genuinely the most polished SaaS UI we've used this year. Onboarding took an afternoon.",
    author: "Sofia Rossi",
    role: "Head of Product, Northwind",
    initials: "SR",
  },
];

// Weekly throughput sample for dashboard chart
export const weeklyThroughput = [
  { label: "Mon", value: 14 },
  { label: "Tue", value: 22 },
  { label: "Wed", value: 18 },
  { label: "Thu", value: 27 },
  { label: "Fri", value: 31 },
  { label: "Sat", value: 9 },
  { label: "Sun", value: 6 },
];

// Status distribution for dashboard donut
export const statusDistribution = [
  { label: "Done", value: 41, color: "oklch(0.78 0.16 165)" },
  { label: "In progress", value: 23, color: "oklch(0.72 0.24 332)" },
  { label: "Review", value: 12, color: "oklch(0.82 0.18 70)" },
  { label: "To do", value: 24, color: "oklch(0.7 0.18 200)" },
];

// FAQ items for pricing page
export const faqs = [
  {
    q: "Can I switch plans later?",
    a: "Yes — upgrade, downgrade, or cancel any time. Changes are prorated automatically and reflected on your next invoice.",
  },
  {
    q: "Do you offer a discount for annual billing?",
    a: "Annual Pro plans receive a 20% discount compared to monthly billing. Enterprise contracts are negotiated per organization.",
  },
  {
    q: "Is my data secure?",
    a: "All data is encrypted in transit and at rest. We are SOC 2 Type II compliant and support SSO, SAML, and SCIM on Pro and above.",
  },
  {
    q: "What happens when my trial ends?",
    a: "You can pick a plan or continue on the free Starter tier. We never delete your data without explicit confirmation.",
  },
  {
    q: "Do you support self-hosting?",
    a: "Self-hosting is available on Enterprise contracts with custom data residency requirements. Talk to sales for details.",
  },
];

// Landing page feature list
export const features = [
  {
    icon: "layout-dashboard",
    title: "Unified dashboard",
    description:
      "KPIs, activity, projects, and tasks on one screen. No tab juggling, no context switching.",
  },
  {
    icon: "kanban",
    title: "Flexible task boards",
    description:
      "List, board, or timeline — switch views without losing state. Drag-and-drop included.",
  },
  {
    icon: "zap",
    title: "Automation that fades away",
    description:
      "Auto-assign, auto-prioritize, auto-escalate. Set rules once and let NovaDesk handle the rest.",
  },
  {
    icon: "shield-check",
    title: "Enterprise-grade security",
    description:
      "SSO, SAML, SCIM, audit logs, and SOC 2 Type II. Compliance is on by default, not bolted on.",
  },
  {
    icon: "line-chart",
    title: "Insights that matter",
    description:
      "Velocity, cycle time, and on-time completion — measured continuously, presented clearly.",
  },
  {
    icon: "sparkles",
    title: "AI-assisted triage",
    description:
      "NovaDesk suggests the next task, drafts updates, and summarizes long threads in seconds.",
  },
];

export const stats = [
  { value: "12k+", label: "teams onboarded" },
  { value: "98%", label: "renewal rate" },
  { value: "4.9/5", label: "average rating" },
  { value: "150+", label: "countries served" },
];

export const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const dashboardNav = [
  { href: "/dashboard", label: "Dashboard", icon: "layout-dashboard" },
  { href: "/projects", label: "Projects", icon: "folder-kanban" },
  { href: "/tasks", label: "Tasks", icon: "list-checks" },
  { href: "/settings", label: "Settings", icon: "settings" },
] as const;
