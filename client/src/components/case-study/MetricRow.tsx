interface MetricRowProps {
  metrics: { value: string; label: string }[];
}

export default function MetricRow({ metrics }: MetricRowProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 my-8 not-prose bg-bg-elev border border-rule rounded-xl p-6">
      {metrics.map((m, i) => (
        <div key={m.label} className={`flex flex-col ${i > 0 ? "sm:border-l sm:border-rule sm:pl-6" : ""}`}>
          <span className="font-display font-bold text-3xl md:text-4xl text-accent leading-none tracking-[-0.02em]">
            {m.value}
          </span>
          <span className="mono-eyebrow mt-2">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
