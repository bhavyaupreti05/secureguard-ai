import { useState, useRef, useCallback } from "react";
import "./index.css";

/* ── Components ── */
import Navbar           from "./components/Navbar";
import HeroSection      from "./components/HeroSection";
import CodeEditor       from "./components/CodeEditor";
import ScanProgress     from "./components/ScanProgress";
import EmptyState       from "./components/EmptyState";
import ResultsDashboard from "./components/ResultsDashboard";
import { DEMO }         from "./components/CodeEditor";

/* ── API base URL (set REACT_APP_API_URL in .env for production) ── */
const API_BASE = process.env.REACT_APP_API_URL || "";

/* ── Scan pipeline step messages ── */
const STEPS = [
  [20, "Parsing code structure..."],
  [35, "Running static analysis..."],
  [52, "Tracing data flow graphs..."],
  [65, "Checking CVE database..."],
  [78, "AI vulnerability reasoning..."],
  [90, "Generating secure patches..."],
];

export default function App() {
  /* ── State ── */
  const [code,        setCode]        = useState(DEMO);
  const [projectName, setProjectName] = useState("demo-express-app.js");
  const [tab,         setTab]         = useState("vulnerabilities");
  const [analyzing,   setAnalyzing]   = useState(false);
  const [progress,    setProgress]    = useState(0);
  const [progressMsg, setProgressMsg] = useState("");
  const [result,      setResult]      = useState(null);
  const [error,       setError]       = useState(null);

  const fileRef    = useRef();
  const editorRef  = useRef();

  /* ── Scroll to editor ── */
  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ── Progress ticker ── */
  const startProgressTicker = (stepList) => {
    let si = 0;
    const iv = setInterval(() => {
      if (si < stepList.length) {
        setProgress(stepList[si][0]);
        setProgressMsg(stepList[si][1]);
        si++;
      }
    }, 750);
    return iv;
  };

  /* ── Scan pasted code ── */
  const analyze = useCallback(async () => {
    if (!code.trim() || analyzing) return;
    setAnalyzing(true);
    setResult(null);
    setError(null);
    setProgress(10);
    setProgressMsg("Initializing scan...");

    const iv = startProgressTicker(STEPS);

    try {
      const res = await fetch(`${API_BASE}/api/scan/code`, {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ code, projectName }),
      });

      clearInterval(iv);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Scan failed. Please try again.");

      setProgress(100);
      setProgressMsg("Scan complete!");
      setTimeout(() => {
        setResult(data);
        setAnalyzing(false);
        setTab("vulnerabilities");
      }, 500);
    } catch (err) {
      clearInterval(iv);
      setError(err.message);
      setAnalyzing(false);
    }
  }, [code, projectName, analyzing]);

  /* ── Scan uploaded file ── */
  const scanFile = useCallback(async (file) => {
    if (!file) return;
    setAnalyzing(true);
    setResult(null);
    setError(null);
    setProgress(10);
    setProgressMsg("Reading file...");
    setProjectName(file.name);

    const fileSteps = [
      [25, "Reading file contents..."],
      [45, "Running security analysis..."],
      [68, "AI vulnerability reasoning..."],
      [85, "Generating report..."],
    ];
    const iv = startProgressTicker(fileSteps);

    try {
      const form = new FormData();
      form.append("file", file);
      const res  = await fetch(`${API_BASE}/api/scan/file`, {
        method: "POST",
        body:   form,
      });

      clearInterval(iv);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File scan failed.");

      setProgress(100);
      setTimeout(() => {
        setResult(data);
        setAnalyzing(false);
        setTab("vulnerabilities");
      }, 500);
    } catch (err) {
      clearInterval(iv);
      setError(err.message);
      setAnalyzing(false);
    }
  }, []);

  /* ── File input handler ── */
  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) scanFile(file);
  };

  /* ── Upload button handler (triggered from Hero CTA) ── */
  const handleUploadClick = () => {
    fileRef.current?.click();
    scrollToEditor();
  };

  return (
    <div className="min-h-screen bg-background bg-grid-pattern text-white font-sans">
      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Hero (only before first scan) ── */}
      {!result && !analyzing && (
        <HeroSection
          onScanClick={scrollToEditor}
          onUploadClick={handleUploadClick}
        />
      )}

      {/* ── Main 2-column layout ── */}
      <main
        ref={editorRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="grid lg:grid-cols-2 gap-6 items-start">

          {/* ─── LEFT: Code Editor Panel ─── */}
          <div className="lg:sticky lg:top-20">
            <CodeEditor
              code={code}
              setCode={setCode}
              projectName={projectName}
              setProjectName={setProjectName}
              onScan={analyze}
              analyzing={analyzing}
              error={error}
              onErrorDismiss={() => setError(null)}
              fileRef={fileRef}
              onFileChange={handleFileInput}
            />
          </div>

          {/* ─── RIGHT: Results / Progress / Empty ─── */}
          <div>
            {/* Empty state */}
            {!result && !analyzing && <EmptyState />}

            {/* Scan in progress */}
            {analyzing && (
              <ScanProgress
                progress={progress}
                msg={progressMsg}
              />
            )}

            {/* Results dashboard */}
            {result && !analyzing && (
              <ResultsDashboard
                result={result}
                projectName={projectName}
                code={code}
                tab={tab}
                setTab={setTab}
                onNewScan={() => {
                  setResult(null);
                  setTab("vulnerabilities");
                }}
              />
            )}
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="mt-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6
          flex flex-wrap items-center justify-between gap-4 text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-white">SecureGuard AI</span>
            <span>·</span>
            <span>OWASP Top 10 Scanner</span>
            <span>·</span>
            <span>Powered by Claude</span>
          </div>
          <div className="font-mono">
            © {new Date().getFullYear()} · B.Tech Final Year Project
          </div>
        </div>
      </footer>
    </div>
  );
}
