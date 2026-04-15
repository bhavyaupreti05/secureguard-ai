import { motion } from "framer-motion";
import { Cpu, Database, Brain, Code2, FileSearch, CheckCircle } from "lucide-react";

/* ── Scan pipeline steps ───────────────────────────────── */
const STEPS = [
  { icon: Code2,       label: "Parsing AST"         },
  { icon: FileSearch,  label: "Static Analysis"      },
  { icon: Database,    label: "CVE Lookup"           },
  { icon: Cpu,         label: "Flow Analysis"        },
  { icon: Brain,       label: "AI Reasoning"         },
  { icon: CheckCircle, label: "Patch Generation"     },
];

/**
 * ScanProgress — full animated overlay shown during scanning
 */
export default function ScanProgress({ progress = 0, msg = "Initializing..." }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        {/* Pulsing indicator */}
        <div className="relative flex-shrink-0">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-60" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-mono text-primary font-medium truncate">
            {msg}
          </p>
        </div>
        <span className="text-sm font-mono font-bold text-white ml-auto flex-shrink-0">
          {progress}%
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative">
        <div className="h-2 bg-surface rounded-full border border-border overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: "linear-gradient(90deg, #3B82F6, #8B5CF6, #22C55E)",
            }}
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        </div>
        {/* Shimmer effect on progress bar */}
        <motion.div
          className="absolute inset-0 rounded-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
        >
          <div className="h-full w-full bg-gradient-to-r
            from-transparent via-white/10 to-transparent
            animate-[shimmer_2s_infinite]" />
        </motion.div>
      </div>

      {/* Step grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {STEPS.map(({ icon: Icon, label }, i) => {
          const threshold = (i / STEPS.length) * 100;
          const active    = progress > threshold;
          const current   = progress > threshold && progress <= ((i + 1) / STEPS.length) * 100;

          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: active ? 1 : 0.35, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border
                transition-all duration-300
                ${active
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-surface border-border text-muted"
                }`}
            >
              <Icon
                size={14}
                className={current ? "animate-pulse" : ""}
              />
              <span className="text-xs font-medium truncate">{label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Scanning animation */}
      <div className="relative h-24 rounded-xl overflow-hidden bg-surface border border-border">
        {/* Fake code lines */}
        <div className="p-4 space-y-2 opacity-40">
          {[60, 85, 45, 70, 55].map((w, i) => (
            <div key={i} className="flex gap-3 items-center">
              <div className="w-6 text-[10px] text-muted font-mono">{i + 1}</div>
              <div
                className="h-2 rounded shimmer"
                style={{ width: `${w}%` }}
              />
            </div>
          ))}
        </div>
        {/* Scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r
            from-transparent via-primary to-transparent opacity-70"
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <p className="text-center text-xs text-muted font-mono">
        Analyzing code with Claude AI · Please wait...
      </p>
    </motion.div>
  );
}
