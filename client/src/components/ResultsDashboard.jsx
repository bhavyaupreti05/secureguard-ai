import { motion } from "framer-motion";
import { ArrowLeft, Download, Lightbulb, ShieldAlert, Code2 } from "lucide-react";
import { SeverityBadge, StatusBadge } from "./ui/Badge";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import ScoreRing from "./ScoreRing";
import StatCard from "./StatCard";
import VulnCard from "./VulnCard";
import SuggestionCard from "./SuggestionCard";

const SEV_COLOR = {
  critical: "#b91c1c",
  high: "#c2410c",
  medium: "#b45309",
  low: "#15803d",
};

export default function ResultsDashboard({
  result, projectName, code,
  tab, setTab, onNewScan,
}) {
  if (!result) return null;

  const vulns = result.vulnerabilities || [];
  const suggestions = result.suggestions || [];

  const counts = {
    critical: vulns.filter((v) => v.severity === "critical").length,
    high: vulns.filter((v) => v.severity === "high").length,
    medium: vulns.filter((v) => v.severity === "medium").length,
    low: vulns.filter((v) => v.severity === "low").length,
  };

  const downloadReport = () => {
    const content = JSON.stringify(result, null, 2);
    const blob = new Blob([content], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `secureguard-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "vulnerabilities", label: "Findings", count: vulns.length, icon: ShieldAlert },
    { id: "suggestions", label: "Suggestions", count: suggestions.length, icon: Lightbulb },
    { id: "code", label: "Source", count: null, icon: Code2 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="space-y-4"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onNewScan} className="gap-1.5">
          <ArrowLeft size={14} />
          New Scan
        </Button>
        <div className="ml-1 flex items-center gap-2 text-xs text-muted">
          <span className="font-mono uppercase tracking-[0.22em] text-neutral-900">
            {projectName}
          </span>
          {result.language && <span>{result.language}</span>}
        </div>
        <div className="ml-auto flex gap-2">
          {(result.owasp_categories || []).slice(0, 2).map((item) => (
            <StatusBadge key={item} label={item.split(" ·")[0]} color="purple" />
          ))}
          <Button variant="dark" size="sm" onClick={downloadReport} className="gap-1.5">
            <Download size={13} />
            Report
          </Button>
        </div>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-start gap-4">
          <ScoreRing score={result.score || 0} />
          <div className="flex flex-1 flex-wrap gap-2 min-w-0">
            <StatCard label="CRITICAL" value={counts.critical} color={SEV_COLOR.critical} sub="immediate" />
            <StatCard label="HIGH" value={counts.high} color={SEV_COLOR.high} sub="soon" />
            <StatCard label="MEDIUM" value={counts.medium} color={SEV_COLOR.medium} sub="review" />
            <StatCard label="FIXES" value={suggestions.length} color="#be185d" sub="available" />
          </div>
        </div>
      </Card>

      {result.summary && (
        <Card className="px-5 py-4">
          <p className="mb-2 text-[10px] font-mono tracking-[0.28em] text-muted">
            SUMMARY
          </p>
          <p className="text-sm leading-7 text-neutral-800">{result.summary}</p>
        </Card>
      )}

      <div className="flex items-center gap-1 border-b border-black/10">
        {tabs.map(({ id, label, count, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-1.5 rounded-t-xl px-4 py-3 text-sm transition-colors ${
              tab === id
                ? "border border-b-0 border-black/10 bg-white text-neutral-900"
                : "text-muted hover:text-neutral-900"
            }`}
          >
            <Icon size={13} />
            {label}
            {count !== null && (
              <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                tab === id ? "bg-primary text-white" : "bg-stone-200 text-muted"
              }`}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {tab === "vulnerabilities" && (
        <div className="space-y-4">
          {["critical", "high", "medium", "low", "info"].map((sev) => {
            const list = vulns.filter((v) => v.severity === sev);
            if (!list.length) return null;

            return (
              <div key={sev}>
                <div className="mb-2 flex items-center gap-2 px-1">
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
            <div className="rounded-2xl border border-black/10 bg-white px-5 py-8 text-center text-sm text-muted">
              No vulnerabilities found in this scan.
            </div>
          )}
        </div>
      )}

      {tab === "suggestions" && (
        <div className="space-y-2">
          {suggestions.map((s, i) => (
            <SuggestionCard key={s.id || i} s={s} index={i} />
          ))}
          {!suggestions.length && (
            <div className="rounded-2xl border border-black/10 bg-white px-5 py-8 text-center text-sm text-muted">
              No improvement suggestions.
            </div>
          )}
        </div>
      )}

      {tab === "code" && (
        <Card className="overflow-hidden p-0">
          <div className="flex items-center gap-2 border-b border-black/10 bg-white/60 px-4 py-3">
            <div className="flex gap-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-[#e11d48]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
              <div className="h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
            </div>
            <span className="ml-2 text-xs font-mono uppercase tracking-[0.22em] text-muted">
              {projectName}
            </span>
          </div>
          <pre className="m-0 max-h-[500px] overflow-y-auto whitespace-pre-wrap break-words p-5 text-xs leading-relaxed text-neutral-800">
            {code}
          </pre>
        </Card>
      )}
    </motion.div>
  );
}
