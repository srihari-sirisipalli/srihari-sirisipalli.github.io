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
        <div className="absolute -top-24 -left-20 w-[520px] h-[520px] rounded-full bg-accent-soft opacity-40 blur-3xl motion-safe:animate-drift-a" />
        <div className="absolute top-40 right-[-140px] w-[440px] h-[440px] rounded-full bg-bg-elev opacity-70 blur-3xl motion-safe:animate-drift-b" />
        <div className="absolute inset-0 grain opacity-[0.12] mix-blend-multiply" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-end">
          <div className="order-2 md:order-1">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-ink-soft mb-6 tracking-wide font-sans flex items-center gap-2 flex-wrap"
            >
              <span className="uppercase text-xs sm:text-sm tracking-[0.18em] text-accent font-medium">Today</span>
              <span className="hidden sm:inline text-ink-faint">/</span>
              <RotatingText
                items={personal.roles}
                className="text-ink font-medium font-display italic"
              />
            </motion.p>

            <h1 className="font-display font-medium text-display-xl text-ink mb-8 leading-[1.05]">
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
                      className={w.italic ? "italic text-accent" : ""}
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
              Leading engineering on projects. Autonomous Underwater Vehicle
              (AUV) design and development, ship design, offshore structures,
              gangways, planning craft. Product development end-to-end. Apps,
              websites, platforms, industry software, AI, digital twins,
              computer vision.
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
                className="inline-flex items-center gap-2 bg-ink text-bg px-6 py-3 rounded-full text-sm font-medium hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent transition-colors group"
              >
                Book a call
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-ink text-sm font-medium link-underline"
              >
                See the work
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 md:order-2 mx-auto md:mx-0 [perspective:1000px]"
          >
            <motion.div
              ref={tiltRef}
              onMouseMove={onPhotoMove}
              onMouseLeave={onPhotoLeave}
              style={reduce ? undefined : { rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
              className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-64 md:h-80 lg:w-72 lg:h-96 rounded-2xl overflow-hidden bg-accent-soft border border-rule shadow-[0_20px_60px_-30px_rgba(11,25,48,0.35)] will-change-transform"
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
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"
              />
            </motion.div>
            <p className="mt-4 text-xs text-ink-faint text-center md:text-right font-medium">
              {personal.location}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
