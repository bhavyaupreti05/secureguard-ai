import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  FileCode,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Button } from "./ui/Button";

function WindowDots() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="h-2.5 w-2.5 rounded-full bg-[#e11d48]" />
      <div className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
      <div className="h-2.5 w-2.5 rounded-full bg-[#16a34a]" />
    </div>
  );
}

const DEMO = `const express = require('express');
const mysql = require('mysql');
const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost', user: 'root',
  password: 'admin123', database: 'users_db'
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = \`SELECT * FROM users WHERE username = '\${username}' AND password = '\${password}'\`;
  db.query(query, (err, results) => {
    if (results.length > 0) {
      res.json({ token: 'abc123hardcoded', user: results[0] });
    } else {
      res.status(401).json({ error: 'Invalid', debug: err });
    }
  });
});

app.get('/user/:id', (req, res) => {
  db.query(\`SELECT * FROM users WHERE id = \${req.params.id}\`, (err, r) => res.json(r));
});

app.post('/ping', (req, res) => {
  require('child_process').exec(\`ping -c 4 \${req.body.host}\`, (e, out) => res.send(out));
});

app.get('/profile/:name', (req, res) => {
  res.send(\`<h1>Welcome \${req.params.name}</h1>\`);
});

app.listen(3000);`;

export default function CodeEditor({
  code, setCode,
  projectName, setProjectName,
  onScan, analyzing, error, onErrorDismiss,
  fileRef, onFileChange,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const lineCount = code.split("\n").length;

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => setIsDragging(false), []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;
    setProjectName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setCode(ev.target.result);
    reader.readAsText(file);
  }, [setCode, setProjectName]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="project-name.js"
          className="min-w-[160px] flex-1 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-mono text-neutral-900 placeholder-subtle focus:outline-none focus:border-neutral-900/20"
        />

        <Button
          variant="dark"
          size="sm"
          onClick={() => fileRef.current?.click()}
          className="gap-1.5 font-mono"
        >
          <Upload size={13} />
          Upload
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setCode(DEMO); setProjectName("demo-express-app.js"); }}
        >
          <RotateCcw size={13} />
          Demo
        </Button>

        {code && (
          <button
            onClick={() => setCode("")}
            className="rounded-xl p-2 text-muted transition-colors hover:bg-black/[0.04] hover:text-neutral-900"
            title="Clear code"
          >
            <Trash2 size={14} />
          </button>
        )}

        <input
          ref={fileRef}
          type="file"
          className="hidden"
          accept=".js,.jsx,.ts,.tsx,.py,.php,.go,.rb,.java,.cs,.html,.env,.yml,.yaml,.json,.sh,.sql,.zip"
          onChange={onFileChange}
        />
      </div>

      <motion.div
        animate={{
          borderColor: isDragging ? "rgba(190, 24, 93, 0.35)" : "rgba(57, 48, 34, 0.12)",
          boxShadow: isDragging
            ? "0 20px 50px rgba(190, 24, 93, 0.10)"
            : "0 18px 40px rgba(54, 44, 29, 0.06)",
        }}
        className="glass-card relative overflow-hidden"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <div className="flex items-center gap-3 border-b border-black/10 bg-white/60 px-4 py-3">
          <WindowDots />
          <span className="min-w-0 flex-1 truncate text-xs font-mono uppercase tracking-[0.22em] text-muted">
            {projectName || "untitled"}
          </span>
          <div className="flex items-center gap-3 text-[11px] font-mono text-subtle">
            <span>{lineCount} lines</span>
            <span>{(code.length / 1024).toFixed(1)} kb</span>
          </div>
        </div>

        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center rounded-[1.25rem] border-2 border-dashed border-primary/35 bg-primary/5"
            >
              <div className="text-center">
                <FileCode size={36} className="mx-auto text-primary" />
                <p className="mt-2 text-sm font-medium text-primary">Drop file to load it</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          placeholder="// Paste your code here..."
          className="code-textarea min-h-[420px] max-h-[560px]"
        />
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-3 rounded-2xl border border-danger/20 bg-red-50 px-4 py-3"
          >
            <AlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-danger" />
            <p className="flex-1 text-sm text-red-800">{error}</p>
            <button onClick={onErrorDismiss} className="text-red-400 hover:text-red-800">
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        variant="primary"
        size="lg"
        onClick={onScan}
        loading={analyzing}
        disabled={!code.trim() || analyzing}
        className="w-full justify-center gap-2 text-base"
      >
        <Play size={18} />
        {analyzing ? "Scanning your code..." : "Scan for Vulnerabilities"}
      </Button>
    </div>
  );
}

export { DEMO };
