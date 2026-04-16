import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Copy, Check, AlertTriangle, MapPin } from "lucide-react";
import { SeverityBadge, StatusBadge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";

const BORDER_CLASS = {
  critical: "vuln-critical",
  high: "vuln-high",
  medium: "vuln-medium",
  low: "vuln-low",
  info: "vuln-info",
};

export default function VulnCard({ v, index = 0 }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyFix = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(v.fix || "").then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      className={cn(
        "glass-card overflow-hidden transition-all duration-200",
        BORDER_CLASS[v.severity] || BORDER_CLASS.info
      )}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-black/[0.02]"
      >
        <div className="flex-1 min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="truncate text-sm font-semibold text-neutral-900">{v.title}</span>
            <SeverityBadge severity={v.severity} />
            {v.cwe && (
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted">
                {v.cwe}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span>{v.category}</span>
            {v.line && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin size={10} />
                  Line {v.line}
                </span>
              </>
            )}
          </div>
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
              <div>
                <p className="mb-2 text-[10px] font-mono uppercase tracking-[0.28em] text-muted">
                  Description
                </p>
                <p className="text-sm leading-7 text-neutral-800">{v.description}</p>
              </div>

              {v.owasp && (
                <div className="flex flex-wrap gap-2">
                  <StatusBadge label={v.owasp} color="purple" />
                  {v.cwe && <StatusBadge label={v.cwe} color="blue" />}
                </div>
              )}

              {v.exploit && (
                <div className="rounded-2xl border border-danger/20 bg-red-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <AlertTriangle size={13} className="text-danger" />
                    <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-danger">
                      Attack scenario
                    </span>
                  </div>
                  <p className="text-sm leading-7 text-red-900">{v.exploit}</p>
                </div>
              )}

              {v.fix && (
                <div className="rounded-2xl border border-black/10 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-muted">
                      Recommended fix
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyFix}
                      className={cn("h-7 gap-1.5 text-xs", copied && "text-primary")}
                    >
                      {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
                    </Button>
                  </div>
                  <pre className="whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-800">
                    {v.fix}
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
