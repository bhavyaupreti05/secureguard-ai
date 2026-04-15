import { motion } from "framer-motion";
import {
  ArrowLeft, Download, RotateCcw,
  ShieldAlert, Lightbulb, Code2
} from "lucide-react";
import { SeverityBadge, StatusBadge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import ScoreRing from "./ScoreRing";
import StatCard from "./StatCard";
import VulnCard from "./VulnCard";
import SuggestionCard from "./SuggestionCard";

/* ── Severity colors for stat cards ───────────────────── */
const SEV_COLOR = {
  critical: "#EF4444",
  high:     "#F97316",
  medium:   "#F59E0B",
  low:      "#22C55E",
};

/**
 * ResultsDashboard — full results panel: score, stats, tabs, vuln list
 */
export default function ResultsDashboard({
  result, projectName, code,
  tab, setTab, onNewScan,
}) {
  if (!result) return null;

  const vulns       = result.vulnerabilities || [];
  const suggestions = result.suggestions || [];

  const counts = {
    critical: vulns.filter(v => v.severity === "critical").length,
    high:     vulns.filter(v => v.severity === "high").length,
    medium:   vulns.filter(v => v.severity === "medium").length,
    low:      vulns.filter(v => v.severity === "low").length,
  };

  /* ── Download report (UI only) ── */
  const downloadReport = () => {
    const content = JSON.stringify(result, null, 2);
    const blob    = new Blob([content], { type: "application/json" });
    const url     = URL.createObjectURL(blob);
    const a       = document.createElement("a");
    a.href        = url;
    a.download    = `secureguard-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const TABS = [
    { id: "vulnerabilities", label: `Vulnerabilities`, count: vulns.length,       icon: ShieldAlert },
    { id: "suggestions",     label: `Improvements`,   count: suggestions.length,  icon: Lightbulb   },
    { id: "code",            label: "Source",          count: null,                icon: Code2       },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="space-y-4"
    >
      {/* ── Top action bar ── */}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onNewScan} className="gap-1.5">
          <ArrowLeft size={14} />
          New Scan
        </Button>
        <div className="flex items-center gap-1.5 text-xs text-muted ml-1">
          <span className="font-mono text-white">{projectName}</span>
          {result.language && (
            <>
              <span>·</span>
              <span className="font-mono">{result.language}</span>
            </>
          )}
        </div>
        <div className="ml-auto flex gap-2">
          {(result.owasp_categories || []).slice(0, 2).map(o => (
            <StatusBadge key={o} label={o.split(" ·")[0]} color="purple" />
          ))}
          <Button variant="dark" size="sm" onClick={downloadReport} className="gap-1.5">
            <Download size={13} />
            Report
          </Button>
        </div>
      </div>

      {/* ── Score + stat cards ── */}
      <Card className="p-5">
        <div className="flex flex-wrap gap-4 items-start">
          <ScoreRing score={result.score || 0} />
          <div className="flex flex-1 flex-wrap gap-2 min-w-0">
            <StatCard label="CRITICAL" value={counts.critical} color={SEV_COLOR.critical} sub="fix now" />
            <StatCard label="HIGH"     value={counts.high}     color={SEV_COLOR.high}     sub="fix soon" />
            <StatCard label="MEDIUM"   value={counts.medium}   color={SEV_COLOR.medium}   sub="review" />
            <StatCard label="FIXES"    value={suggestions.length} color="#3B82F6"         sub="suggested" />
          </div>
        </div>
      </Card>

      {/* ── Executive summary ── */}
      {result.summary && (
        <Card className="px-5 py-4">
          <p className="text-[10px] font-mono text-muted tracking-widest mb-2">
            EXECUTIVE SUMMARY
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">{result.summary}</p>
        </Card>
      )}

      {/* ── Tabs ── */}
      <div className="flex items-center gap-1 border-b border-border">
        {TABS.map(({ id, label, count, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium
              border-b-2 -mb-px transition-all duration-150
              ${tab === id
                ? "border-primary text-primary"
                : "border-transparent text-muted hover:text-white"
              }`}
          >
            <Icon size={13} />
            {label}
            {count !== null && (
              <span className={`inline-flex items-center justify-center
                w-5 h-5 text-[10px] font-bold rounded-full
                ${tab === id ? "bg-primary text-white" : "bg-surface text-muted"}`}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Tab: Vulnerabilities ── */}
      {tab === "vulnerabilities" && (
        <div className="space-y-4">
          {["critical", "high", "medium", "low", "info"].map(sev => {
            const list = vulns.filter(v => v.severity === sev);
            if (!list.length) return null;
            return (
              <div key={sev}>
                <div className="flex items-center gap-2 mb-2 px-1">
                  <SeverityBadge severity={sev} />
                  <span className="text-xs text-muted">
                    {list.length} issue{list.length > 1 ? "s" : ""}
                  </span>
                </div>
                <div className="space-y-2">
                  {list.map((v, i) => (
                    <VulnCard key={v.id || i} v={v} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
          {!vulns.length && (
            <div className="text-center py-10 text-muted text-sm">
              🎉 No vulnerabilities found!
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Suggestions ── */}
      {tab === "suggestions" && (
        <div className="space-y-2">
          {suggestions.map((s, i) => (
            <SuggestionCard key={s.id || i} s={s} index={i} />
          ))}
          {!suggestions.length && (
            <div className="text-center py-10 text-muted text-sm">
              No improvement suggestions.
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Source Code ── */}
      {tab === "code" && (
        <Card className="overflow-hidden p-0">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface/60">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-xs font-mono text-muted ml-2">{projectName}</span>
          </div>
          <pre className="p-5 m-0 text-xs font-mono text-gray-300 leading-relaxed
            whitespace-pre-wrap break-words max-h-[500px] overflow-y-auto">
            {code}
          </pre>
        </Card>
      )}
    </motion.div>
  );
}
