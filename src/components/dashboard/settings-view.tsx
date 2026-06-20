"use client";

import * as React from "react";
import { Save, User, Bell, Shield, Palette } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SettingsView() {
  const { toast } = useToast();
  const [saving, setSaving] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast({
        title: "Settings saved",
        description: "Your profile and preferences have been updated.",
      });
    }, 600);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your profile, notifications, security, and appearance.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Profile */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="size-4 text-primary" />
              <CardTitle>Profile</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar className="size-16">
                <AvatarFallback className="gradient-brand text-base font-semibold text-white">
                  AC
                </AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-sm font-medium">Ava Chen</p>
                <p className="text-xs text-muted-foreground">
                  ava@novadesk.app
                </p>
                <Button type="button" variant="outline" size="sm">
                  Upload new photo
                </Button>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" defaultValue="Ava Chen" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  defaultValue="ava@novadesk.app"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" defaultValue="Staff Engineer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tz">Time zone</Label>
                <Select defaultValue="Asia/Kolkata">
                  <SelectTrigger id="tz" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Asia/Kolkata">Asia / Kolkata</SelectItem>
                    <SelectItem value="Asia/Tokyo">Asia / Tokyo</SelectItem>
                    <SelectItem value="Europe/Berlin">Europe / Berlin</SelectItem>
                    <SelectItem value="America/New_York">
                      America / New York
                    </SelectItem>
                    <SelectItem value="America/Los_Angeles">
                      America / Los Angeles
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  rows={3}
                  defaultValue="Staff engineer focused on product velocity, design systems, and developer experience."
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="size-4 text-primary" />
              <CardTitle>Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                id: "notif-mentions",
                label: "Mentions",
                description: "Notify me when someone @-mentions me in a task or comment.",
                defaultChecked: true,
              },
              {
                id: "notif-assignments",
                label: "Task assignments",
                description: "Notify me when a task is assigned to me.",
                defaultChecked: true,
              },
              {
                id: "notif-deadlines",
                label: "Deadline reminders",
                description: "Send a reminder 24 hours before a task is due.",
                defaultChecked: true,
              },
              {
                id: "notif-weekly",
                label: "Weekly digest",
                description: "Email me a Monday-morning summary of last week.",
                defaultChecked: false,
              },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-start justify-between gap-4 rounded-lg border p-3"
              >
                <div>
                  <p className="text-sm font-medium">{row.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {row.description}
                  </p>
                </div>
                <Switch defaultChecked={row.defaultChecked} aria-label={row.label} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Security */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="size-4 text-primary" />
              <CardTitle>Security</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="current">Current password</Label>
                <Input id="current" type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new">New password</Label>
                <Input id="new" type="password" placeholder="••••••••" />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Two-factor authentication</p>
                <p className="text-xs text-muted-foreground">
                  Add an extra layer of security to your account.
                </p>
              </div>
              <Switch defaultChecked aria-label="2FA" />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Active sessions</p>
                <p className="text-xs text-muted-foreground">
                  You are signed in on 2 devices.
                </p>
              </div>
              <Button type="button" variant="outline" size="sm">
                Sign out everywhere
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="size-4 text-primary" />
              <CardTitle>Appearance</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Dark mode</p>
                <p className="text-xs text-muted-foreground">
                  Toggle between dark and light themes.
                </p>
              </div>
              <ThemeToggle />
            </div>
          </CardContent>
        </Card>

        {/* Sticky save bar */}
        <div className="sticky bottom-4 z-10 flex justify-end">
          <div className="flex items-center gap-3 rounded-xl border bg-background/95 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-xs text-muted-foreground">
              Changes apply immediately.
            </p>
            <Button
              type="submit"
              disabled={saving}
              className="gradient-brand text-white"
            >
              <Save className="size-4" />
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
