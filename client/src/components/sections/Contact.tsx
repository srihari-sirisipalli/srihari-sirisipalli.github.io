import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Mail, Linkedin, Github, type LucideIcon } from "lucide-react";
import { personal } from "@/data/personal";

const iconMap: Record<string, LucideIcon> = {
  LinkedIn: Linkedin,
  GitHub: Github,
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 border-t border-rule">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mono-eyebrow text-accent mb-4">
            <span className="text-ink-faint mr-2">10</span>Get in touch
          </p>
          <h2 className="font-display text-display-lg font-bold text-ink mb-10 max-w-3xl leading-[1.05]">
            Have a product that needs
            <br />
            <span className="text-accent">building</span>?
          </h2>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 max-w-4xl">
            <div>
              <p className="mono-eyebrow mb-4">Book a call</p>
              <a
                href={personal.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-accent-ink px-6 py-3 rounded-full text-sm font-mono font-medium tracking-mono hover:shadow-lit transition-all group"
              >
                <Calendar size={16} />
                Schedule a discovery call
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p className="mt-4 text-sm text-ink-soft">
                Fifteen minutes. We talk product, scope, and fit.
              </p>
            </div>

            <div>
              <p className="mono-eyebrow mb-4">Or reach out</p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`mailto:${personal.email}`}
                    className="inline-flex items-center gap-2 text-ink-soft hover:text-accent link-underline transition-colors"
                  >
                    <Mail size={16} />
                    <span className="font-mono text-sm">{personal.email}</span>
                  </a>
                </li>
                {personal.socialLinks.map((link) => {
                  const Icon = iconMap[link.platform];
                  return (
                    <li key={link.platform}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-ink-soft hover:text-accent link-underline transition-colors"
                      >
                        {Icon && <Icon size={16} />}
                        <span className="font-mono text-sm">{link.platform}</span>
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href={personal.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 text-ink-soft hover:text-accent link-underline transition-colors font-mono text-sm"
                  >
                    Resume.pdf
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
