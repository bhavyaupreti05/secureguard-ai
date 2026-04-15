import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Lightbulb, Copy, Check } from "lucide-react";
import { Button } from "./ui/Button";

const PRIORITY_COLOR = {
  high:   "text-danger border-danger/30 bg-danger/10",
  medium: "text-warning border-warning/30 bg-warning/10",
  low:    "text-accent border-accent/30 bg-accent/10",
};

/**
 * SuggestionCard — expandable improvement/suggestion card
 */
export default function SuggestionCard({ s, index = 0 }) {
  const [open, setOpen]     = useState(false);
  const [copied, setCopied] = useState(false);

  const copyImpl = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(s.implementation || "").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const priorityCls = PRIORITY_COLOR[s.priority?.toLowerCase()] || PRIORITY_COLOR.low;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="glass-card overflow-hidden border-l-[3px] border-l-primary/60
        transition-all duration-200"
    >
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left
          hover:bg-white/[0.02] transition-colors"
      >
        <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20
          flex items-center justify-center flex-shrink-0">
          <Lightbulb size={13} className="text-primary" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className="text-sm font-semibold text-white truncate">{s.title}</span>
            {s.priority && (
              <span className={`text-[10px] font-mono font-bold tracking-widest
                px-2 py-0.5 rounded border ${priorityCls}`}>
                {s.priority.toUpperCase()}
              </span>
            )}
          </div>
          <div className="text-xs text-muted">{s.category}</div>
        </div>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-muted flex-shrink-0"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-4 py-4 space-y-4">
              <p className="text-sm text-gray-300 leading-relaxed">{s.description}</p>

              {s.implementation && (
                <div className="rounded-xl bg-primary/5 border border-primary/20 p-3.5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono text-primary tracking-widest">
                      IMPLEMENTATION
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyImpl}
                      className="text-xs gap-1.5 h-7"
                    >
                      {copied
                        ? <><Check size={11} /> Copied!</>
                        : <><Copy size={11} /> Copy</>
                      }
                    </Button>
                  </div>
                  <pre className="text-xs text-blue-200/90 font-mono leading-relaxed
                    whitespace-pre-wrap break-words">
                    {s.implementation}
                  </pre>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
