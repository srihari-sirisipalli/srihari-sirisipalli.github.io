import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/research", label: "Research" },
  { href: "/experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pathname] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b",
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-rule"
          : "bg-transparent border-transparent",
      )}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between py-4 sm:py-5">
          <Link
            href="/"
            className="font-display text-lg sm:text-xl font-bold tracking-editorial text-ink hover:text-accent transition-colors"
          >
            {personal.name.split(" ")[0]}
            <span className="text-accent">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs font-medium uppercase tracking-mono transition-colors",
                    active ? "text-accent" : "text-ink-soft hover:text-ink",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute left-4 right-4 -bottom-px h-[2px] bg-accent"
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
            <a
              href={personal.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-6 inline-flex items-center gap-2 bg-accent text-accent-ink px-4 py-2 rounded-full text-xs font-mono font-medium uppercase tracking-mono hover:shadow-lit transition-all"
            >
              Book a call
            </a>
          </nav>

          <div className="md:hidden flex items-center gap-3">
            <a
              href={personal.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono font-medium tracking-mono uppercase text-accent-ink bg-accent px-3 py-2 rounded-full hover:shadow-lit transition-all"
            >
              Book a call
            </a>
            <button
              className="p-2 -m-2 text-ink"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pb-6 flex flex-col gap-1 border-t border-rule pt-4"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "font-mono text-sm font-medium uppercase tracking-mono py-3 px-2 border-l-2",
                    active
                      ? "text-accent border-accent bg-bg-elev"
                      : "text-ink-soft border-transparent hover:text-ink hover:border-rule",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
