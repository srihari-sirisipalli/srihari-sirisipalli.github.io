import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { personal } from "@/data/personal";
import RotatingText from "@/components/ui/RotatingText";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const H1_WORDS: { text: string; italic?: boolean }[] = [
  { text: "I" },
  { text: "lead,", italic: true },
  { text: "engineer,", italic: true },
  { text: "\n" },
  { text: "and" },
  { text: "build.", italic: true },
];

export default function Hero() {
  const reduce = useReducedMotion();

  const tiltRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 15 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 15 });

  const onPhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onPhotoLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="relative pt-36 pb-16 sm:pt-40 sm:pb-24 md:pt-48 md:pb-32 px-5 sm:px-8 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(30,31,40,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(30,31,40,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 90% 70% at 30% 40%, black 0%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 30% 40%, black 0%, transparent 75%)",
          }}
        />
        <div className="absolute -top-40 -left-40 w-[720px] h-[720px] rounded-full bg-accent/[0.14] blur-[140px] motion-safe:animate-sheen" />
        <div className="absolute top-32 right-[-200px] w-[520px] h-[520px] rounded-full bg-accent/[0.08] blur-[120px] motion-safe:animate-sheen" style={{ animationDelay: "-6s" }} />
        <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-accent/[0.05] blur-[100px] motion-safe:animate-sheen" style={{ animationDelay: "-12s" }} />
        <div className="absolute inset-0 grain" />
        <svg
          aria-hidden
          className="absolute top-24 right-8 w-32 h-32 text-accent/30 hidden md:block motion-safe:animate-sheen"
          style={{ animationDelay: "-3s" }}
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 4" />
          <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <line x1="50" y1="2" x2="50" y2="10" stroke="currentColor" strokeWidth="0.5" />
          <line x1="50" y1="90" x2="50" y2="98" stroke="currentColor" strokeWidth="0.5" />
          <line x1="2" y1="50" x2="10" y2="50" stroke="currentColor" strokeWidth="0.5" />
          <line x1="90" y1="50" x2="98" y2="50" stroke="currentColor" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-end">
          <div className="order-2 md:order-1">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 flex items-center gap-3 flex-wrap"
            >
              <span className="inline-flex items-center gap-2 mono-eyebrow text-accent">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
                Today
              </span>
              <span className="text-ink-faint font-mono text-xs">/</span>
              <RotatingText
                items={personal.roles}
                className="text-ink font-medium font-display"
              />
            </motion.p>

            <h1 className="font-display font-bold text-display-xl text-ink mb-8 leading-[1.02] tracking-[-0.03em]">
              <span className="sr-only">I lead, engineer, and build.</span>
              <span aria-hidden className="flex flex-wrap gap-x-3 gap-y-1">
                {H1_WORDS.map((w, idx) => {
                  if (w.text === "\n") {
                    return <span key={idx} className="basis-full h-0" />;
                  }
                  return (
                    <motion.span
                      key={idx}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: reduce ? 0 : 0.08 * idx,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={w.italic ? "text-accent" : ""}
                    >
                      {w.text}
                    </motion.span>
                  );
                })}
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-lg md:text-xl text-ink-soft leading-relaxed max-w-2xl mb-10"
            >
              AI systems, apps, and industry software, built end to end. Deep
              engineering (AUV, ship design, offshore structures, digital
              twins, CFD, FEA) when a project calls for it. Fractional CTO at{" "}
              <span className="text-ink font-medium">Openct</span>.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-4 items-center"
            >
              <a
                href={personal.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-accent-ink px-6 py-3 rounded-full text-sm font-mono font-medium tracking-mono hover:shadow-lit transition-all group"
              >
                Book a call
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-ink text-sm font-mono font-medium tracking-mono link-underline"
              >
                See the work
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mt-14 max-w-2xl pt-8 border-t border-rule"
            >
              {personal.stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display font-bold text-3xl sm:text-4xl text-accent leading-none mb-2">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </dd>
                  <dt className="mono-eyebrow">{s.label}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 md:order-2 mx-auto md:mx-0 [perspective:1000px] relative"
          >
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-accent pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-accent pointer-events-none" />
            <motion.div
              ref={tiltRef}
              onMouseMove={onPhotoMove}
              onMouseLeave={onPhotoLeave}
              style={reduce ? undefined : { rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
              className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-64 md:h-80 lg:w-72 lg:h-96 rounded-2xl overflow-hidden bg-bg-elev border border-rule shadow-[0_30px_80px_-24px_rgba(0,229,255,0.4)] will-change-transform"
            >
              <img
                src="/sri.jpg"
                alt={personal.name}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/sri-placeholder.svg";
                }}
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-accent/20"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-mono uppercase text-accent"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
                  Online
                </span>
                <span>{personal.location.split(",")[0]}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
