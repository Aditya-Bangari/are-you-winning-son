"use client";

import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  delay?: number;
}

export function GlassCard({
  children,
  className = "",
  spotlight = false,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`
        relative overflow-hidden rounded-2xl glass
        ${spotlight ? "spotlight spotlight-glow" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
