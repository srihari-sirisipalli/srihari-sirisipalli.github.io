import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  workExperience,
  consultingRole,
  advisoryExperience,
} from "@/data/experience";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function ExperiencePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <motion.header
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-16"
      >
        <p className="mono-eyebrow text-accent mb-4">
          <span className="text-ink-faint mr-2">/</span>Experience
        </p>
        <h1 className="font-display font-bold text-display-lg text-ink mb-6 leading-[1.05]">
          Where I&apos;ve <span className="text-accent">built</span>.
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl leading-relaxed">
          What I do now, the range of things I&apos;ve led and built, and the
          roles that got me here.
        </p>
      </motion.header>

      <SectionHeading>Current</SectionHeading>
      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-12 mb-24"
      >
        {workExperience
          .filter((r) => r.period.includes("Present"))
          .map((r) => (
            <RoleCard key={r.id} role={r} />
          ))}
      </motion.ol>

      <SectionHeading>Practice areas</SectionHeading>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="mb-24"
      >
        <div className="mb-10">
          <h3 className="font-display font-bold text-2xl text-ink mb-2">
            {consultingRole.title}
          </h3>
          <p className="font-mono text-sm text-ink-soft tracking-mono">
            {consultingRole.company} <span className="text-accent mx-1">·</span> {consultingRole.period} <span className="text-accent mx-1">·</span>{" "}
            {consultingRole.location}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
          {consultingRole.projects.map((p) => (
            <div key={p.id} className="card-lit bg-bg-elev rounded-xl p-6">
              <h4 className="font-display font-bold text-lg text-ink mb-3">{p.title}</h4>
              <ul className="text-sm text-ink-soft space-y-2 list-inside">
                {p.achievements.map((a, i) => (
                  <li key={i} className="pl-4 relative before:content-['/'] before:absolute before:left-0 before:text-accent before:font-mono">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {advisoryExperience.length > 0 && (
        <>
          <SectionHeading>Advisory</SectionHeading>
          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-12 mb-24"
          >
            {advisoryExperience.map((r) => (
              <RoleCard key={r.id} role={r} />
            ))}
          </motion.ol>
        </>
      )}

      <SectionHeading>Earlier</SectionHeading>
      <motion.ol
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-12"
      >
        {workExperience
          .filter((r) => !r.period.includes("Present"))
          .map((r) => (
            <RoleCard key={r.id} role={r} />
          ))}
      </motion.ol>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
      <h2 className="font-display font-bold text-2xl text-ink">
        {children}
      </h2>
      <div className="flex-1 h-px bg-rule" />
    </div>
  );
}

function RoleCard({
  role,
}: {
  role: {
    id: string;
    title: string;
    company: string;
    period: string;
    location: string;
    achievements: string[];
  };
}) {
  return (
    <motion.li variants={staggerItem}>
      <div className="grid sm:grid-cols-[180px_1fr] gap-4 sm:gap-8 group">
        <div>
          <p className="font-mono text-sm text-ink tracking-mono">{role.period}</p>
          <p className="font-mono text-xs text-ink-faint mt-1 tracking-mono">{role.location}</p>
        </div>
        <div className="relative pl-6 border-l border-rule group-hover:border-accent/60 transition-colors">
          <span
            aria-hidden
            className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-bg border-2 border-rule group-hover:border-accent group-hover:bg-accent transition-all"
          />
          <h3 className="font-display font-bold text-xl text-ink mb-1 leading-tight">{role.title}</h3>
          <p className="font-mono text-sm text-accent mb-4 tracking-mono">{role.company}</p>
          <ul className="text-sm text-ink-soft space-y-2 list-inside">
            {role.achievements.map((a, i) => (
              <li key={i} className="pl-4 relative before:content-['/'] before:absolute before:left-0 before:text-accent before:font-mono">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.li>
  );
}
