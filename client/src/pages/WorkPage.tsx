import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { workProjects } from "@/data/projects";
import PortfolioCard from "@/components/work/PortfolioCard";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", ...Array.from(new Set(workProjects.map((p) => p.category)))];

export default function WorkPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (category === "All") return workProjects;
    return workProjects.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-16"
      >
        <p className="mono-eyebrow text-accent mb-4">
          <span className="text-ink-faint mr-2">/</span>Work
        </p>
        <h1 className="font-display font-bold text-display-lg text-ink mb-6 max-w-3xl leading-[1.05]">
          Things I&apos;ve <span className="text-accent">led</span> and{" "}
          <span className="text-accent">built</span>.
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
          Products, systems, engineering projects, apps, industry software.
          Shipped for clients and built inside my own practice.
        </p>
      </motion.div>

      <div className="flex flex-wrap gap-2 mb-12">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "font-mono text-xs uppercase tracking-mono px-4 py-2 rounded-full border transition-all",
              category === cat
                ? "bg-accent text-accent-ink border-accent shadow-lit"
                : "bg-transparent text-ink-soft border-rule hover:border-accent/60 hover:text-ink",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
      >
        {filtered.map((p) => (
          <li key={p.id}>
            <PortfolioCard project={p} />
          </li>
        ))}
      </motion.ul>

      {filtered.length === 0 && (
        <p className="text-center text-ink-faint py-16">No projects in this category yet.</p>
      )}
    </div>
  );
}
