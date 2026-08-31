import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitCommit, GitPullRequest, Star, GitFork, GitBranch } from "lucide-react";

interface Activity {
  id: string;
  kind: "commit" | "pr" | "star" | "fork" | "branch";
  repo: string;
  detail: string;
  url: string;
  at: string;
}

interface GhEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    commits?: { message: string; sha: string }[];
    ref?: string;
    ref_type?: string;
    pull_request?: { title: string; html_url: string; number: number };
    action?: string;
  };
}

const GH_USER = "srihari-sirisipalli";

function mapEvent(e: GhEvent): Activity | null {
  const repoUrl = `https://github.com/${e.repo.name}`;
  switch (e.type) {
    case "PushEvent": {
      const commit = e.payload.commits?.[0];
      if (!commit) return null;
      return {
        id: e.id,
        kind: "commit",
        repo: e.repo.name,
        detail: commit.message.split("\n")[0],
        url: `${repoUrl}/commit/${commit.sha}`,
        at: e.created_at,
      };
    }
    case "PullRequestEvent": {
      const pr = e.payload.pull_request;
      if (!pr) return null;
      return {
        id: e.id,
        kind: "pr",
        repo: e.repo.name,
        detail: `${e.payload.action} PR: ${pr.title}`,
        url: pr.html_url,
        at: e.created_at,
      };
    }
    case "WatchEvent":
      return {
        id: e.id,
        kind: "star",
        repo: e.repo.name,
        detail: "Starred",
        url: repoUrl,
        at: e.created_at,
      };
    case "ForkEvent":
      return {
        id: e.id,
        kind: "fork",
        repo: e.repo.name,
        detail: "Forked",
        url: repoUrl,
        at: e.created_at,
      };
    case "CreateEvent":
      if (e.payload.ref_type !== "branch" && e.payload.ref_type !== "tag") return null;
      return {
        id: e.id,
        kind: "branch",
        repo: e.repo.name,
        detail: `New ${e.payload.ref_type}: ${e.payload.ref}`,
        url: repoUrl,
        at: e.created_at,
      };
    default:
      return null;
  }
}

function iconFor(kind: Activity["kind"]) {
  switch (kind) {
    case "commit":
      return GitCommit;
    case "pr":
      return GitPullRequest;
    case "star":
      return Star;
    case "fork":
      return GitFork;
    case "branch":
      return GitBranch;
  }
}

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const secs = Math.max(1, Math.round((now - then) / 1000));
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.round(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

export default function RecentActivity() {
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${GH_USER}/events/public?per_page=30`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<GhEvent[]>;
      })
      .then((events) => {
        if (cancelled) return;
        const mapped = events.map(mapEvent).filter((x): x is Activity => x !== null);
        setActivities(mapped.slice(0, 5));
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed || (activities !== null && activities.length === 0)) return null;

  return (
    <section className="py-24 sm:py-32 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm text-accent tracking-wide mb-4 uppercase font-medium">
              Recent activity
            </p>
            <h2 className="font-display text-display-lg text-ink">
              Live from <em className="italic text-accent">GitHub</em>.
            </h2>
          </motion.div>
          <a
            href={`https://github.com/${GH_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-ink font-medium inline-flex items-center gap-1 link-underline"
          >
            @{GH_USER}
          </a>
        </div>

        <ol className="border-t border-rule">
          {(activities ?? Array.from({ length: 4 })).map((a, i) => {
            if (!a) {
              return (
                <li
                  key={`skeleton-${i}`}
                  className="grid grid-cols-[auto_1fr_auto] gap-4 items-center py-4 border-b border-rule"
                >
                  <div className="w-4 h-4 rounded-full bg-rule" />
                  <div className="h-4 bg-rule/60 rounded w-2/3" />
                  <div className="h-3 bg-rule/60 rounded w-14" />
                </li>
              );
            }
            const Icon = iconFor(a.kind);
            return (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-b border-rule"
              >
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-[auto_1fr_auto] gap-4 items-center py-4 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded"
                >
                  <Icon size={16} className="text-accent shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-ink truncate group-hover:text-accent transition-colors">
                      {a.detail}
                    </p>
                    <p className="text-xs text-ink-faint truncate">{a.repo}</p>
                  </div>
                  <span className="text-xs text-ink-faint tabular-nums shrink-0">
                    {timeAgo(a.at)}
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
