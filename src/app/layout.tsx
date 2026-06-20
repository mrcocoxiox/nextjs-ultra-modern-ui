import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NovaDesk — Ultra-modern SaaS productivity dashboard",
    template: "%s · NovaDesk",
  },
  description:
    "NovaDesk is an ultra-modern SaaS productivity dashboard. Plan projects, track tasks, monitor KPIs, and ship faster with a clean, premium interface.",
  keywords: [
    "NovaDesk",
    "SaaS",
    "productivity",
    "dashboard",
    "project management",
    "Next.js",
    "TypeScript",
  ],
  authors: [{ name: "NovaDesk" }],
  openGraph: {
    title: "NovaDesk — Ultra-modern SaaS productivity dashboard",
    description:
      "Plan projects, track tasks, monitor KPIs, and ship faster with a clean, premium interface.",
    siteName: "NovaDesk",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaDesk — Ultra-modern SaaS productivity dashboard",
    description:
      "Plan projects, track tasks, monitor KPIs, and ship faster with a clean, premium interface.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
