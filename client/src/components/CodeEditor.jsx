import { useRef, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileCode, Trash2, Play, RotateCcw, AlertTriangle, X } from "lucide-react";
import { Button } from "./ui/Button";

/* ── macOS window buttons ──────────────────────────────── */
function WindowDots() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
      <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
      <div className="w-3 h-3 rounded-full bg-[#28c840]" />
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

/**
 * CodeEditor — left panel with dark textarea, drag-drop, file upload
 */
export default function CodeEditor({
  code, setCode,
  projectName, setProjectName,
  onScan, analyzing, error, onErrorDismiss,
  fileRef, onFileChange,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const lineCount = code.split("\n").length;

  /* ── Drag-and-drop ── */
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
      {/* ── Toolbar row ── */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Project name input */}
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          placeholder="project-name.js"
          className="flex-1 min-w-[140px] px-3 py-2 rounded-lg text-sm font-mono
            bg-surface border border-border text-white placeholder-muted
            focus:outline-none focus:border-primary/50 transition-colors"
        />

        {/* Upload button */}
        <Button
          variant="dark"
          size="sm"
          onClick={() => fileRef.current?.click()}
          className="gap-1.5 font-mono"
        >
          <Upload size={13} />
          Upload
        </Button>

        {/* Demo button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => { setCode(DEMO); setProjectName("demo-express-app.js"); }}
        >
          <RotateCcw size={13} />
          Demo
        </Button>

        {/* Clear button */}
        {code && (
          <button
            onClick={() => setCode("")}
            className="p-2 rounded-lg text-muted hover:text-danger hover:bg-danger/10
              transition-all duration-150"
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

      {/* ── Editor window ── */}
      <motion.div
        animate={{
          borderColor: isDragging ? "rgba(59,130,246,0.6)" : "rgba(30,45,74,1)",
          boxShadow: isDragging
            ? "0 0 30px rgba(59,130,246,0.2)"
            : "0 4px 24px rgba(0,0,0,0.4)",
        }}
        className="glass-card overflow-hidden"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface/60">
          <WindowDots />
          <span className="text-xs font-mono text-muted ml-2 flex-1 truncate">
            {projectName || "untitled"}
          </span>
          <div className="flex items-center gap-3 text-[11px] font-mono text-muted">
            <span>{lineCount} lines</span>
            <span>{(code.length / 1024).toFixed(1)}kb</span>
            {isDragging && (
              <span className="text-primary animate-pulse">Drop file here</span>
            )}
          </div>
        </div>

        {/* Drag overlay */}
        <AnimatePresence>
          {isDragging && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 flex items-center justify-center
                bg-primary/5 border-2 border-dashed border-primary/50 rounded-xl"
            >
              <div className="text-center">
                <FileCode size={40} className="text-primary mx-auto mb-2" />
                <p className="text-primary font-medium">Drop your file here</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Textarea */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          placeholder="// Paste your code here, or drag & drop a file above..."
          className="code-textarea min-h-[380px] max-h-[520px]"
        />
      </motion.div>

      {/* ── Error banner ── */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-start gap-3 px-4 py-3 rounded-xl
              bg-danger/10 border border-danger/30"
          >
            <AlertTriangle size={16} className="text-danger mt-0.5 flex-shrink-0" />
            <p className="flex-1 text-sm text-red-300">{error}</p>
            <button onClick={onErrorDismiss} className="text-muted hover:text-white">
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Scan button ── */}
      <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
        <Button
          variant="primary"
          size="lg"
          onClick={onScan}
          loading={analyzing}
          disabled={!code.trim() || analyzing}
          className="w-full text-base font-bold tracking-wide gap-2"
        >
          <Play size={18} />
          {analyzing ? "Scanning your code..." : "Scan for Vulnerabilities"}
        </Button>
      </motion.div>
    </div>
  );
}

export { DEMO };
