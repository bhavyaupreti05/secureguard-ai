import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Lightbulb, Copy, Check } from "lucide-react";
import { Button } from "./ui/Button";

const PRIORITY_COLOR = {
  high: "text-red-800 border-red-200 bg-red-50",
  medium: "text-amber-800 border-amber-200 bg-amber-50",
  low: "text-green-800 border-green-200 bg-green-50",
};

export default function SuggestionCard({ s, index = 0 }) {
  const [open, setOpen] = useState(false);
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
      transition={{ delay: index * 0.05, duration: 0.25 }}
      className="glass-card overflow-hidden border-l-[3px] border-l-primary/70"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-black/[0.02]"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Lightbulb size={14} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-semibold text-neutral-900">{s.title}</span>
            {s.priority && (
              <span className={`rounded-full border px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.2em] ${priorityCls}`}>
                {s.priority}
              </span>
            )}
          </div>
          <div className="text-xs text-muted">{s.category}</div>
        </div>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-muted"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-black/10 px-4 py-4">
              <p className="text-sm leading-7 text-neutral-800">{s.description}</p>

              {s.implementation && (
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-muted">
                      Implementation
                    </span>
                    <Button variant="ghost" size="sm" onClick={copyImpl} className="h-7 gap-1.5 text-xs">
                      {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
                    </Button>
                  </div>
                  <pre className="whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-800">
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
