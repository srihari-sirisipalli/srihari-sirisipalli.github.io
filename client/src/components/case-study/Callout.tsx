import type { ReactNode } from "react";
import { Info, AlertTriangle, AlertCircle, Lightbulb } from "lucide-react";

type CalloutKind = "info" | "warning" | "danger" | "insight";

interface CalloutProps {
  kind?: CalloutKind;
  title?: string;
  children: ReactNode;
}

const icons: Record<CalloutKind, typeof Info> = {
  info: Info,
  warning: AlertTriangle,
  danger: AlertCircle,
  insight: Lightbulb,
};

const kindStyles: Record<CalloutKind, { border: string; iconColor: string; label: string }> = {
  info: {
    border: "border-l-accent",
    iconColor: "text-accent",
    label: "Note",
  },
  insight: {
    border: "border-l-accent",
    iconColor: "text-accent",
    label: "Insight",
  },
  warning: {
    border: "border-l-signal-warn",
    iconColor: "text-signal-warn",
    label: "Warning",
  },
  danger: {
    border: "border-l-signal-warn",
    iconColor: "text-signal-warn",
    label: "Watch out",
  },
};

export default function Callout({ kind = "info", title, children }: CalloutProps) {
  const Icon = icons[kind];
  const s = kindStyles[kind];
  return (
    <aside
      className={`my-8 rounded-r-lg border-l-2 ${s.border} bg-bg-elev px-6 py-5 not-prose relative`}
      role="note"
    >
      <div className={`flex items-center gap-2 mb-2 mono-eyebrow ${s.iconColor}`}>
        <Icon size={14} />
        <span>{title ?? s.label}</span>
      </div>
      <div className="text-sm text-ink leading-relaxed [&>*:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
