import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface RotatingTextProps {
  items: string[];
  intervalMs?: number;
  className?: string;
}

export default function RotatingText({
  items,
  intervalMs = 2200,
  className = "",
}: RotatingTextProps) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || items.length <= 1) return;
    const id = window.setInterval(() => {
      setI((n) => (n + 1) % items.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [items.length, intervalMs, reduce]);

  return (
    <span
      className={`relative inline-flex items-baseline ${className}`}
      aria-live="polite"
    >
      <span className="invisible whitespace-nowrap">
        {items.reduce((a, b) => (a.length >= b.length ? a : b), "")}
      </span>
      <span className="absolute inset-0 flex items-baseline">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={items[i]}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="whitespace-nowrap"
          >
            {items[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span
        aria-hidden
        className="ml-1 inline-block h-[0.9em] w-[1px] translate-y-[0.1em] bg-current opacity-70 animate-caret"
      />
    </span>
  );
}
