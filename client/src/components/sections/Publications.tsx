import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { publications, type Publication } from "@/data/publications";
import { staggerContainer, staggerItem } from "@/lib/animations";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function boldAuthor(authors: string): (string | JSX.Element)[] {
  const target = "Sirisipalli, S. H.";
  const parts = authors.split(target);
  const out: (string | JSX.Element)[] = [];
  parts.forEach((p, i) => {
    out.push(p);
    if (i < parts.length - 1) {
      out.push(<strong key={i} className="text-ink">{target}</strong>);
    }
  });
  return out;
}

export default function Publications() {
  if (publications.length === 0) return null;

  return (
    <section id="publications" className="mb-20 sm:mb-24">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8"
      >
        <p className="text-sm text-accent tracking-wide mb-3 uppercase font-medium">
          Publications
        </p>
        <h2 className="font-display text-display-md text-ink">
          Peer-reviewed <em className="italic text-accent">papers</em>.
        </h2>
      </motion.div>

      <motion.ul
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid gap-6"
      >
        {publications.map((p) => (
          <motion.li key={p.id} variants={staggerItem}>
            <PublicationCard pub={p} />
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <a
      href={pub.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl p-6 sm:p-7 border border-rule bg-bg-elev transition-all duration-500 hover:border-accent hover:-translate-y-1 hover:shadow-[0_18px_50px_-30px_rgba(11,25,48,0.35)] motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-ink-faint uppercase tracking-wide mb-4 font-medium">
        <span className="inline-flex items-center gap-1.5">
          <FileText size={13} className="text-accent" />
          {pub.type === "journal" ? "Journal article" : pub.type === "conference" ? "Conference paper" : "Preprint"}
        </span>
        <span className="text-rule">·</span>
        <span>{formatDate(pub.date)}</span>
        {pub.peerReviewed && (
          <>
            <span className="text-rule">·</span>
            <span>Peer-reviewed</span>
          </>
        )}
        {pub.openAccess && (
          <>
            <span className="text-rule">·</span>
            <span>Open access</span>
          </>
        )}
      </div>

      <h3 className="font-display text-xl sm:text-2xl text-ink mb-3 leading-snug group-hover:text-accent transition-colors flex items-start gap-2">
        <span>{pub.title}</span>
        <ArrowUpRight
          size={18}
          className="text-ink-faint mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
        />
      </h3>

      <p className="text-sm text-ink-soft mb-3">{boldAuthor(pub.authors)}</p>
      <p className="text-sm text-ink-faint mb-4 italic">{pub.venue}</p>

      <p className="text-sm text-ink-soft leading-relaxed mb-5">{pub.summary}</p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="text-ink-faint">
          Role: <span className="text-ink-soft">{pub.role}</span>
        </span>
        <span className="text-rule">·</span>
        <span className="text-ink-faint">
          DOI: <span className="text-accent font-medium">{pub.doi}</span>
        </span>
      </div>

      <ul className="flex flex-wrap gap-2 mt-5">
        {pub.keywords.map((k) => (
          <li
            key={k}
            className="text-xs text-ink-soft border border-rule px-2.5 py-1 rounded-full"
          >
            {k}
          </li>
        ))}
      </ul>
    </a>
  );
}
