import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/projects";
import { caseStudySlugs } from "@/data/caseStudies";
import { staggerContainer, staggerItem } from "@/lib/animations";

const FEATURED_IDS = ["auv-underwater-vehicle", "openct-rebuild", "offshore-digital-twin"];

export default function FeaturedWork() {
  const featured = FEATURED_IDS.map((id) => portfolio.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <section id="work-preview" className="py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mono-eyebrow text-accent mb-4">
              <span className="text-ink-faint mr-2">02</span>Selected work
            </p>
            <h2 className="font-display font-bold text-display-lg text-ink leading-[1.05]">
              Recent <span className="text-accent">builds</span>.
            </h2>
          </motion.div>
          <Link
            href="/work"
            className="font-mono text-xs uppercase tracking-mono text-ink-soft hover:text-accent inline-flex items-center gap-1 link-underline transition-colors"
          >
            All work
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {featured.map((p) => (
            <motion.li key={p.id} variants={staggerItem}>
              <ProjectPreviewCard project={p} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

function ProjectPreviewCard({ project }: { project: typeof portfolio[number] }) {
  const hasCaseStudy = caseStudySlugs.has(project.id);
  const externalHref = hasCaseStudy ? undefined : project.href;

  const inner = (
    <div className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0">
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-bg-sunk border border-rule mb-4 group-hover:border-accent/60 transition-all duration-500 group-hover:shadow-[0_20px_60px_-24px_rgba(0,229,255,0.35)] relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] opacity-90 group-hover:opacity-100"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/work/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/40 to-transparent pointer-events-none" />
      </div>
      <p className="mono-eyebrow mb-2">
        {project.category}
      </p>
      <h3 className="font-display font-bold text-xl text-ink mb-2 group-hover:text-accent transition-colors leading-tight">
        {project.title}
      </h3>
      <p className="text-sm text-ink-soft leading-relaxed">
        {project.description}
      </p>
    </div>
  );

  const focusable =
    "block group rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  if (hasCaseStudy) {
    return (
      <Link href={`/work/${project.id}`} className={focusable}>
        {inner}
      </Link>
    );
  }
  if (externalHref) {
    return (
      <a
        href={externalHref}
        target="_blank"
        rel="noopener noreferrer"
        className={focusable}
      >
        {inner}
      </a>
    );
  }
  return <div className="block group">{inner}</div>;
}
