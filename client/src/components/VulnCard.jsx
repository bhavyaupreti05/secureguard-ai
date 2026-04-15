import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Copy, Check, AlertTriangle, Shield, MapPin } from "lucide-react";
import { SeverityBadge, StatusBadge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";

/* ── Border color map ──────────────────────────────────── */
const BORDER_CLASS = {
  critical: "vuln-critical",
  high:     "vuln-high",
  medium:   "vuln-medium",
  low:      "vuln-low",
  info:     "vuln-info",
};

const ICON_MAP = {
  critical: "💀",
  high:     "🔴",
  medium:   "🟡",
  low:      "🟢",
  info:     "🔵",
};

/**
 * VulnCard — expandable vulnerability card with fix, attack scenario, OWASP tag
 */
export default function VulnCard({ v, index = 0 }) {
  const [open, setOpen]     = useState(false);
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
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={cn(
        "glass-card overflow-hidden transition-all duration-200",
        BORDER_CLASS[v.severity] || BORDER_CLASS.info,
        open && "shadow-card"
      )}
    >
      {/* ── Header (always visible) ── */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left
          hover:bg-white/[0.02] transition-colors duration-150"
      >
        {/* Severity icon */}
        <span className="text-lg flex-shrink-0">{ICON_MAP[v.severity] || "🔵"}</span>

        {/* Title + meta */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <span className="text-sm font-semibold text-white truncate">{v.title}</span>
            <SeverityBadge severity={v.severity} />
            {v.cwe && (
              <span className="text-[10px] font-mono text-muted">{v.cwe}</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-muted">
            <span>{v.category}</span>
            {v.line && (
              <>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <MapPin size={10} />
                  Line {v.line}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Chevron */}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 text-muted"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      {/* ── Expandable body ── */}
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

              {/* Description */}
              <div>
                <p className="text-[11px] font-mono text-muted tracking-widest mb-2">DESCRIPTION</p>
                <p className="text-sm text-gray-300 leading-relaxed">{v.description}</p>
              </div>

              {/* OWASP tag */}
              {v.owasp && (
                <div className="flex flex-wrap gap-2">
                  <StatusBadge label={v.owasp} color="purple" />
                  {v.cwe && <StatusBadge label={v.cwe} color="blue" />}
                </div>
              )}

              {/* Attack scenario */}
              {v.exploit && (
                <div className="rounded-xl bg-danger/5 border border-danger/20 p-3.5">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={13} className="text-danger" />
                    <span className="text-[11px] font-mono text-danger tracking-widest">
                      ATTACK SCENARIO
                    </span>
                  </div>
                  <p className="text-sm text-red-200/80 leading-relaxed">{v.exploit}</p>
                </div>
              )}

              {/* Recommended fix */}
              {v.fix && (
                <div className="rounded-xl bg-accent/5 border border-accent/20 p-3.5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Shield size={13} className="text-accent" />
                      <span className="text-[11px] font-mono text-accent tracking-widest">
                        RECOMMENDED FIX
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyFix}
                      className={cn(
                        "text-xs gap-1.5 h-7",
                        copied && "text-accent border-accent/30"
                      )}
                    >
                      {copied
                        ? <><Check size={11} /> Copied!</>
                        : <><Copy size={11} /> Copy fix</>
                      }
                    </Button>
                  </div>
                  <pre className="text-xs text-green-200/90 font-mono leading-relaxed
                    whitespace-pre-wrap break-words">
                    {v.fix}
                  </pre>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2 pt-1">
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  View Fix Details
                </Button>
                <Button variant="accent" size="sm" className="flex-1 text-xs">
                  Apply Patch
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
