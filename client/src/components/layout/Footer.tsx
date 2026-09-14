import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer
      className="border-t border-rule mt-24 bg-bg-sunk"
      style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mb-10">
          <div>
            <p className="mono-eyebrow text-accent mb-3">Contact</p>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="font-mono text-sm text-ink-soft hover:text-accent transition-colors link-underline"
                >
                  {personal.email}
                </a>
              </li>
              <li>
                <a
                  href={personal.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-ink-soft hover:text-accent transition-colors link-underline"
                >
                  Book a call
                </a>
              </li>
              <li>
                <a
                  href={personal.resumeUrl}
                  download
                  className="font-mono text-sm text-ink-soft hover:text-accent transition-colors link-underline"
                >
                  Resume.pdf
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mono-eyebrow text-accent mb-3">Elsewhere</p>
            <ul className="space-y-2">
              {personal.socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-ink-soft hover:text-accent transition-colors link-underline"
                  >
                    {link.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mono-eyebrow text-accent mb-3">Colophon</p>
            <p className="text-sm text-ink-soft leading-relaxed">
              Built with React, Vite, Tailwind, and MDX. Hosted on GitHub
              Pages. Type set in Space Grotesk, Inter, and JetBrains Mono.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-faint tracking-mono">
            &copy; {new Date().getFullYear()} {personal.name}
            <span className="text-accent mx-2">·</span>
            {personal.location}
          </p>
          <p className="font-mono text-xs text-ink-faint tracking-mono uppercase">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-signal-ok mr-2 align-middle animate-pulse-dot" />
            Available for select work
          </p>
        </div>
      </div>
    </footer>
  );
}
