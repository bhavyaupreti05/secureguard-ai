/**
 * StatCard — compact metric card used in results summary row
 */
export default function StatCard({ label, value, color, sub }) {
  return (
    <div
      className="flex-1 min-w-[90px] rounded-2xl border border-black/10 bg-white px-4 py-4"
      style={{ borderColor: `${color}30` }}
    >
      <div className="mb-2 text-[10px] font-mono uppercase tracking-[0.24em] text-muted">
        {label}
      </div>
      <div
        className="text-3xl font-bold font-mono leading-none"
        style={{ color }}
      >
        {value}
      </div>
      {sub && (
        <div className="mt-1.5 text-[11px] text-muted">{sub}</div>
      )}
    </div>
  );
}
