"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { MobileNavBar } from "@/components/layout/MobileNavBar";
import { FloatingActionButton } from "@/components/ui/FloatingActionButton";
import { AddFDModal } from "@/components/modals/AddFDModal";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showAddFD, setShowAddFD] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative z-10 min-h-screen bg-[var(--background)]">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onAddFD={() => {
          setShowAddFD(true);
          setSidebarOpen(false);
        }}
      />
      <MobileTopBar onMenuClick={() => setSidebarOpen(true)} />
      <div className="pl-0 lg:pl-64">
        <main className="min-h-screen pb-20 pt-16 lg:pb-24 lg:pt-0">
          {children}
        </main>
      </div>
      <MobileNavBar />
      <FloatingActionButton onClick={() => setShowAddFD(true)} />
      <AddFDModal isOpen={showAddFD} onClose={() => setShowAddFD(false)} />
    </div>
  );
}
