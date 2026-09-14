import { useEffect } from "react";
import { motion } from "framer-motion";
import { researchProjects } from "@/data/projects";
import PortfolioCard from "@/components/work/PortfolioCard";
import Publications from "@/components/sections/Publications";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function ResearchPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-16"
      >
        <p className="mono-eyebrow text-accent mb-4">
          <span className="text-ink-faint mr-2">/</span>Research
        </p>
        <h1 className="font-display font-bold text-display-lg text-ink mb-6 max-w-3xl leading-[1.05]">
          Research alongside the{" "}
          <span className="text-accent">product work</span>.
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
          Longer-horizon threads. Autonomous underwater systems, ML for
          engineering R&amp;D, an autonomous swarm paper, and frameworks I use
          to help teams pick the right technology.
        </p>
      </motion.div>

      <Publications />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <p className="mono-eyebrow text-accent mb-3">
          Ongoing research
        </p>
        <h2 className="font-display font-bold text-display-md text-ink leading-[1.1]">
          Threads in <span className="text-accent">progress</span>.
        </h2>
      </motion.div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
      >
        {researchProjects.map((p) => (
          <li key={p.id}>
            <PortfolioCard project={p} />
          </li>
        ))}
      </motion.ul>

      {researchProjects.length === 0 && (
        <p className="text-center text-ink-faint py-16">No research pieces yet.</p>
      )}
    </div>
  );
}
