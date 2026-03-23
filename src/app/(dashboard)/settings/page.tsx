"use client";

import { PageHeader } from "@/components/layout/PageHeader";
import { GlassCard } from "@/components/ui/GlassCard";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account and preferences" />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <GlassCard delay={0.1}>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white">Profile</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Update your name, email, and profile picture.
            </p>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-sm text-[var(--muted)]">Name</label>
                <input
                  type="text"
                  defaultValue="Son"
                  className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-[var(--muted)]">Email</label>
                <input
                  type="email"
                  defaultValue="son@winning.com"
                  className="w-full rounded-xl border border-[var(--border)] bg-white/5 px-4 py-3 text-white focus:border-[var(--accent)] focus:outline-none"
                />
              </div>
              <button className="rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-black">
                Save Changes
              </button>
            </div>
          </div>
        </GlassCard>
        <GlassCard delay={0.15}>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white">Notifications</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Choose how you want to be notified.
            </p>
            <div className="mt-4 space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-white">SIP Reminders</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-white">Budget Alerts</span>
                <input type="checkbox" defaultChecked className="rounded" />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-white">Weekly Summary</span>
                <input type="checkbox" className="rounded" />
              </label>
            </div>
          </div>
        </GlassCard>
      </div>
    </>
  );
}
