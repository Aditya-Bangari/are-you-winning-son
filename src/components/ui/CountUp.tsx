"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface CountUpProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  inView?: boolean;
  delay?: number;
}

function formatIndian(num: number, decimals: number): string {
  const fixed = num.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  if (intPart.length <= 3) {
    return decPart ? `${intPart}.${decPart}` : intPart;
  }
  const lastThree = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  const withCommas = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
  return decPart ? `${withCommas}.${decPart}` : withCommas;
}

/**
 * Stepped animation: hundreds (phase 1) → thousands (phase 2) → final (phase 3).
 * Creates the incremental counting effect: small steps first, then bigger, then lock.
 */
function getSteppedValue(
  progress: number,
  start: number,
  end: number,
  decimals: number
): number {
  const range = end - start;
  if (range <= 0 || progress >= 1) return end;

  const step100 = 100 * Math.pow(10, -decimals);
  const step1000 = 1000 * Math.pow(10, -decimals);

  if (end < step1000) {
    const p = 1 - Math.pow(1 - progress, 2);
    return start + range * p;
  }

  if (progress < 0.35) {
    const p = progress / 0.35;
    const eased = 1 - Math.pow(1 - p, 1.5);
    const current = start + range * eased * 0.4;
    return Math.min(Math.floor(current / step100) * step100, end);
  }
  if (progress < 0.75) {
    const p = (progress - 0.35) / 0.4;
    const current = start + range * (0.4 + p * 0.5);
    const thousands = Math.floor(current / step1000) * step1000;
    const hundreds = Math.floor(current / step100) * step100;
    return Math.min(Math.max(thousands, hundreds), end);
  }
  const p = (progress - 0.75) / 0.25;
  const eased = 1 - Math.pow(1 - p, 2);
  const current = start + range * (0.9 + eased * 0.1);
  return Math.round(current * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function CountUp({
  value,
  duration = 1400,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
  inView: useInViewOption = true,
  delay = 0,
}: CountUpProps) {
  const intValue = Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  const startValue =
    intValue >= 1000
      ? Math.floor(intValue / 1000) * 1000
      : Math.max(0, Math.floor(intValue * 0.7));
  const [displayValue, setDisplayValue] = useState(startValue);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (useInViewOption && !inView) return;

    const startTime = Date.now() + delay;
    const end = intValue;
    const start = startValue;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      if (elapsed < 0) {
        requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const stepped = getSteppedValue(progress, start, end, decimals);
      setDisplayValue(Math.min(stepped, end));

      if (progress < 1) requestAnimationFrame(animate);
      else setDisplayValue(end);
    };

    requestAnimationFrame(animate);
  }, [intValue, duration, inView, delay, useInViewOption, startValue, decimals]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatIndian(displayValue, decimals)}
      {suffix}
    </span>
  );
}
