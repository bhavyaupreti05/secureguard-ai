/**
 * StatCard — compact metric card used in results summary row
 */
export default function StatCard({ label, value, color, sub }) {
  return (
    <div
      className="flex-1 min-w-[80px] px-4 py-4 rounded-xl
        bg-surface border border-border
        transition-all duration-200 hover:border-opacity-50"
      style={{ borderColor: `${color}30` }}
    >
      <div className="text-[10px] font-mono tracking-widest text-muted mb-2">
        {label}
      </div>
      <div
        className="text-3xl font-bold font-mono leading-none"
        style={{ color }}
      >
        {value}
      </div>
      {sub && (
        <div className="text-[11px] text-muted mt-1.5">{sub}</div>
      )}
    </div>
  );
}
