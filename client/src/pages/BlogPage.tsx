import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

export default function BlogPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="mb-16"
      >
        <p className="mono-eyebrow text-accent mb-4">
          <span className="text-ink-faint mr-2">/</span>Writing
        </p>
        <h1 className="font-display font-bold text-display-lg text-ink mb-6 leading-[1.05]">
          Notes on building <span className="text-accent">products</span>.
        </h1>
      </motion.div>

      {blogPosts.length === 0 ? (
        <p className="text-ink-faint">No posts yet.</p>
      ) : (
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-10"
        >
          {blogPosts.map((post) => (
            <motion.li key={post.slug} variants={staggerItem} className="border-b border-rule pb-10 last:border-b-0">
              <Link href={`/blog/${post.slug}`} className="group block">
                {post.date && (
                  <p className="mono-eyebrow mb-3">
                    {post.date}
                  </p>
                )}
                <h2 className="font-display font-bold text-2xl md:text-3xl text-ink group-hover:text-accent transition-colors mb-3 inline-flex items-center gap-2 leading-tight">
                  {post.title}
                  <ArrowUpRight size={20} className="text-ink-faint group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h2>
                {post.summary && (
                  <p className="text-ink-soft leading-relaxed">{post.summary}</p>
                )}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
