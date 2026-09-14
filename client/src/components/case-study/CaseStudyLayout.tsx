import type { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { portfolio, type PortfolioProject } from "@/data/projects";

export function getProject(id: string): PortfolioProject | undefined {
  return portfolio.find((p) => p.id === id);
}

export default function CaseStudyLayout({
  project,
  children,
}: {
  project: PortfolioProject;
  children: ReactNode;
}) {
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <Link
        href="/work"
        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-mono text-ink-soft hover:text-accent transition-colors mb-12 link-underline"
      >
        <ArrowLeft size={14} />
        All work
      </Link>

      <header className="mb-16">
        <p className="mono-eyebrow text-accent mb-4">
          {project.category}
        </p>
        <h1 className="font-display font-bold text-display-lg text-ink mb-6 leading-[1.05]">
          {project.title}
        </h1>
        <p className="text-lg text-ink-soft leading-relaxed">
          {project.description}
        </p>
        {project.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="font-mono text-xs text-ink-soft border border-rule px-2.5 py-1 rounded-full hover:border-accent hover:text-accent transition-colors"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {project.links && project.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-8">
            {project.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-accent text-accent-ink px-4 py-2 rounded-full text-xs font-mono font-medium uppercase tracking-mono hover:shadow-lit transition-all"
              >
                {l.label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H8M17 7V16"/></svg>
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="case-study-prose">{children}</div>

      <footer className="mt-16 pt-8 border-t border-rule">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-mono text-ink-soft hover:text-accent transition-colors link-underline"
        >
          <ArrowLeft size={14} />
          More work
        </Link>
      </footer>
    </article>
  );
}
