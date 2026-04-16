import { useState, useRef, useCallback } from "react";
import "./index.css";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CodeEditor from "./components/CodeEditor";
import ScanProgress from "./components/ScanProgress";
import EmptyState from "./components/EmptyState";
import ResultsDashboard from "./components/ResultsDashboard";
import { DEMO } from "./components/CodeEditor";

const API_BASE = process.env.REACT_APP_API_URL || "";

const STEPS = [
  [20, "Preparing review..."],
  [38, "Reading source structure..."],
  [58, "Checking risky patterns..."],
  [78, "Generating findings..."],
  [90, "Formatting results..."],
];

export default function App() {
  const [code, setCode] = useState(DEMO);
  const [projectName, setProjectName] = useState("demo-express-app.js");
  const [tab, setTab] = useState("vulnerabilities");
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const fileRef = useRef();
  const editorRef = useRef();

  const scrollToEditor = () => {
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, projectName }),
      });

      clearInterval(iv);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Scan failed. Please try again.");

      setProgress(100);
      setProgressMsg("Scan complete");
      setTimeout(() => {
        setResult(data);
        setAnalyzing(false);
        setTab("vulnerabilities");
      }, 400);
    } catch (err) {
      clearInterval(iv);
      setError(err.message);
      setAnalyzing(false);
    }
  }, [code, projectName, analyzing]);

  const scanFile = useCallback(async (file) => {
    if (!file) return;
    setAnalyzing(true);
    setResult(null);
    setError(null);
    setProgress(10);
    setProgressMsg("Reading file...");
    setProjectName(file.name);

    const fileSteps = [
      [25, "Reading file..."],
      [45, "Reviewing source..."],
      [68, "Generating findings..."],
      [85, "Preparing report..."],
    ];
    const iv = startProgressTicker(fileSteps);

    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch(`${API_BASE}/api/scan/file`, {
        method: "POST",
        body: form,
      });

      clearInterval(iv);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "File scan failed.");

      setProgress(100);
      setTimeout(() => {
        setResult(data);
        setAnalyzing(false);
        setTab("vulnerabilities");
      }, 400);
    } catch (err) {
      clearInterval(iv);
      setError(err.message);
      setAnalyzing(false);
    }
  }, []);

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) scanFile(file);
  };

  const handleUploadClick = () => {
    fileRef.current?.click();
    scrollToEditor();
  };

  return (
    <div className="min-h-screen bg-background text-neutral-900 font-sans">
      <Navbar />

      {!result && !analyzing && (
        <HeroSection
          onScanClick={scrollToEditor}
          onUploadClick={handleUploadClick}
        />
      )}

      <main
        ref={editorRef}
        className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8"
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24">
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

          <div>
            {!result && !analyzing && <EmptyState />}

            {analyzing && (
              <ScanProgress
                progress={progress}
                msg={progressMsg}
              />
            )}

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

      <footer className="mt-16 border-t border-black/6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6 text-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-neutral-900">SecureGuard AI</span>
            <span>•</span>
            <span>Minimal review interface</span>
          </div>
          <div className="font-mono">
            {new Date().getFullYear()} • B.Tech Final Year Project
          </div>
        </div>
      </footer>
    </div>
  );
}
