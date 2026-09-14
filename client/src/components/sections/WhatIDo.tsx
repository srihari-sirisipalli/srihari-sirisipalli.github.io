import { motion } from "framer-motion";
import {
  Sparkles, Waves, Smartphone, Server, Zap, Eye, Ruler, Anchor, Bot,
  Ship, Compass, Cpu,
  type LucideIcon,
} from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const pillars: { icon: LucideIcon; label: string; hint: string }[] = [
  { icon: Ship, label: "Ship & Boat Design", hint: "Naval architecture, hydrostatics, stability" },
  { icon: Waves, label: "Offshore Structures", hint: "Platforms, risers, mooring, gangways" },
  { icon: Anchor, label: "AUV & Underwater", hint: "Leading vehicle design and delivery" },
  { icon: Compass, label: "Simulations", hint: "CFD, FEA, MOSES, hydrodynamics" },
  { icon: Cpu, label: "Digital Twins", hint: "Marine, offshore, battery, motion" },
  { icon: Bot, label: "AI, ML & GenAI", hint: "LLMs, RAG, offline agents, DL" },
  { icon: Eye, label: "Computer Vision", hint: "Detection, tracking, retrieval" },
  { icon: Zap, label: "Automation", hint: "CAD, CAE, DOE, CI/CD, pipelines" },
  { icon: Ruler, label: "Industry Software", hint: "Domain apps for engineering teams" },
  { icon: Smartphone, label: "Apps", hint: "Mobile and desktop, Flutter and PyQt" },
  { icon: Server, label: "Websites & Platforms", hint: "Full-stack web, in production" },
  { icon: Sparkles, label: "Fractional CTO", hint: "Product, delivery, teams" },
];

export default function WhatIDo() {
  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8 border-t border-rule">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col gap-4"
        >
          <p className="mono-eyebrow text-accent">
            <span className="text-ink-faint mr-2">01</span>What I do
          </p>
          <h2 className="font-display text-display-lg font-bold text-ink max-w-3xl leading-[1.05]">
            Lead. Engineer. <span className="text-accent">Build</span>.
            <br />
            End to end.
          </h2>
        </motion.div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule border border-rule rounded-2xl overflow-hidden"
        >
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.li
                key={p.label}
                variants={staggerItem}
                className="relative bg-bg-elev p-6 sm:p-7 hover:bg-bg-sunk transition-colors group cursor-default"
              >
                <div className="flex items-start justify-between mb-5">
                  <Icon size={22} className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:scale-110" strokeWidth={1.5} />
                  <span className="mono-eyebrow text-ink-faint">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="font-display font-bold text-lg sm:text-xl text-ink mb-2 leading-tight">
                  {p.label}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {p.hint}
                </p>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-accent opacity-0 group-hover:opacity-40 transition-opacity rounded-none"
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
