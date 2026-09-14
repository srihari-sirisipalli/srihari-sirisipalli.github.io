import { motion } from "framer-motion";
import { personal } from "@/data/personal";
import { workExperience, consultingRole } from "@/data/experience";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 bg-bg-sunk">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mono-eyebrow text-accent mb-4">
            <span className="text-ink-faint mr-2">09</span>About
          </p>
          <p className="font-display font-bold text-3xl md:text-4xl text-ink leading-[1.1] max-w-4xl mb-10 tracking-[-0.02em]">
            {personal.bio[0]}
          </p>

          <motion.dl
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 max-w-4xl mb-14 pt-8 border-t border-rule"
          >
            {personal.stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
              >
                <dd className="font-display font-bold text-4xl sm:text-5xl text-accent leading-none mb-2">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mono-eyebrow">
                  {s.label}
                </dt>
              </motion.div>
            ))}
          </motion.dl>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-8 max-w-4xl">
            <div>
              <p className="mono-eyebrow text-accent mb-3">Now</p>
              <p className="text-ink-soft leading-relaxed">
                Leading engineering on an Autonomous Underwater Vehicle (AUV)
                build. Fractional CTO at Openct. Independent practice picking
                up the work a client needs. Engineering on projects, or
                shipping products end to end.
              </p>
            </div>
            <div>
              <p className="mono-eyebrow text-accent mb-3">Where</p>
              <p className="text-ink-soft leading-relaxed">
                {personal.location}. Working remote across timezones.
              </p>
            </div>
            <div>
              <p className="mono-eyebrow text-accent mb-3">Recent roles</p>
              <ul className="text-ink-soft space-y-2 font-mono text-sm">
                <li>{consultingRole.title} <span className="text-ink-faint">/</span> {consultingRole.company}</li>
                {workExperience.slice(0, 2).map((r) => (
                  <li key={r.id}>{r.title} <span className="text-ink-faint">/</span> {r.company}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mono-eyebrow text-accent mb-3">Also</p>
              <p className="text-ink-soft leading-relaxed">
                Research alongside product work. Co-author on the ADMOS UAV
                swarm paper. Mentored 3 teams at CODEIAM hackathon, 2 landed
                in the top 5 of 40.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
