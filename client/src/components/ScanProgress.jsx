import { motion } from "framer-motion";

const STEPS = [
  "Preparing input",
  "Checking structure",
  "Reviewing patterns",
  "Generating findings",
];

export default function ScanProgress({ progress = 0, msg = "Initializing..." }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-muted">
            Scan in progress
          </div>
          <p className="mt-3 text-2xl font-semibold text-neutral-900">{msg}</p>
        </div>
        <div className="text-3xl font-mono text-primary">{progress}%</div>
      </div>

      <div className="mt-6 h-2 overflow-hidden rounded-full bg-stone-200">
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {STEPS.map((label, index) => {
          const threshold = ((index + 1) / STEPS.length) * 100;
          const active = progress >= threshold - 20;

          return (
            <div
              key={label}
              className={`rounded-2xl border px-4 py-3 text-sm transition-colors ${
                active
                  ? "border-primary/20 bg-primary/5 text-neutral-900"
                  : "border-black/10 bg-white text-muted"
              }`}
            >
              {label}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
