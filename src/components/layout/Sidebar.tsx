"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings, HelpCircle, Landmark, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/budgeting", label: "Monthly Budgeting" },
  { href: "/investments", label: "Investments" },
  { href: "/net-worth", label: "Net Worth" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFD?: () => void;
}

function SidebarContent({ onAddFD }: { onAddFD?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-1 flex-col p-4">
      <div className="mb-8 px-2 py-3">
        <Logo href="/" size="md" />
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} prefetch={true}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`
                  relative flex items-center gap-3 rounded-xl px-4 py-3
                  ${isActive
                    ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[var(--accent)]"
                    transition={{ type: "spring", bounce: 0.2 }}
                  />
                )}
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-[var(--border)] pt-4">
        <button
          onClick={onAddFD}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--accent)]/50 bg-[var(--accent)]/5 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/10 active:bg-[var(--accent)]/15"
        >
          <Landmark className="h-4 w-4" />
          Add New FD
        </button>
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-[var(--muted)] hover:bg-white/5 hover:text-white active:bg-white/5"
        >
          <Settings className="h-4 w-4" />
          Settings
        </Link>
        <Link
          href="/support"
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-[var(--muted)] hover:bg-white/5 hover:text-white active:bg-white/5"
        >
          <HelpCircle className="h-4 w-4" />
          Support
        </Link>
      </div>
    </div>
  );
}

export function Sidebar({ isOpen, onClose, onAddFD }: SidebarProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-64 flex-col border-r border-[var(--card-border)] glass">
        <SidebarContent onAddFD={onAddFD} />
      </aside>

      {/* Mobile: slide-over drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 z-50 flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--card-border)] glass shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4">
                <Logo href="/" size="md" onClick={onClose} />
                <button
                  onClick={onClose}
                  aria-label="Close menu"
                  className="rounded-lg p-2 text-[var(--muted)] hover:bg-white/10 hover:text-white active:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SidebarContent onAddFD={onAddFD} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
