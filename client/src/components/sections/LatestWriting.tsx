import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { staggerContainer, staggerItem } from "@/lib/animations";

function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function LatestWriting() {
  const latest = blogPosts.slice(0, 2);
  if (latest.length === 0) return null;

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm text-accent tracking-wide mb-4 uppercase font-medium">
              Latest writing
            </p>
            <h2 className="font-display text-display-lg text-ink">
              Notes from the <em className="italic text-accent">practice</em>.
            </h2>
          </motion.div>
          <Link
            href="/blog"
            className="text-sm text-ink font-medium inline-flex items-center gap-1 link-underline"
          >
            All writing
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 gap-6 md:gap-8"
        >
          {latest.map((post) => (
            <motion.li key={post.slug} variants={staggerItem}>
              <Link
                href={`/blog/${post.slug}`}
                className="block group rounded-xl p-6 sm:p-7 border border-rule bg-bg-elev transition-all duration-500 hover:border-accent hover:-translate-y-1 hover:shadow-[0_18px_50px_-30px_rgba(11,25,48,0.35)] motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <p className="text-xs text-ink-faint uppercase tracking-wide mb-3 font-medium">
                  {formatDate(post.date)}
                </p>
                <h3 className="font-display text-xl sm:text-2xl text-ink mb-3 group-hover:text-accent transition-colors flex items-start gap-2">
                  <span>{post.title}</span>
                  <ArrowUpRight
                    size={18}
                    className="text-ink-faint mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {post.summary}
                </p>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
