import { motion } from "framer-motion";
import { personal } from "@/data/personal";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function NowStrip() {
  const updated = formatDate(personal.now.updatedAt);

  return (
    <section className="px-5 sm:px-8 pb-4 pt-2">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 py-4 border-y border-rule"
      >
        <div className="flex items-center gap-3 shrink-0">
          <span className="relative flex h-2 w-2" aria-hidden>
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-xs uppercase tracking-wide text-accent font-medium">
            Now
          </span>
        </div>
        <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
          {personal.now.focus}
        </p>
        {updated && (
          <p className="text-xs text-ink-faint sm:ml-auto shrink-0">
            Updated {updated}
          </p>
        )}
      </motion.div>
    </section>
  );
}
