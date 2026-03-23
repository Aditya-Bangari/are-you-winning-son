"use client";

import Link from "next/link";

interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const sizeClasses = {
  sm: "text-xs",
  md: "text-sm sm:text-base",
  lg: "text-base sm:text-lg",
};

export function Logo({ href = "/", size = "md", className = "", onClick }: LogoProps) {
  const content = (
    <span
      className={`inline-flex items-center font-extrabold uppercase tracking-[0.18em] ${sizeClasses[size]} ${className}`}
    >
      <span className="text-[var(--accent)]">A</span>
      <span className="text-white">Y</span>
      <span className="text-white">W</span>
      <span className="text-[var(--accent)]">S</span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="flex items-center gap-2">
        {content}
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden />
      </Link>
    );
  }

  return content;
}
