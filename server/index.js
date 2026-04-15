require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const multer = require("multer");
const rateLimit = require("express-rate-limit");
const fetch = require("node-fetch");
const path = require("path");
const fs = require("fs");
const AdmZip = require("adm-zip");

const app = express();
const PORT = process.env.PORT || 4000;
const MAX_MB = parseInt(process.env.MAX_FILE_SIZE_MB || "5");

// ── Security Middleware ────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

// Support multiple allowed origins: set CLIENT_URL as comma-separated list
// e.g. CLIENT_URL=https://secureguard.vercel.app,http://localhost:3000
const ALLOWED_ORIGINS = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map(o => o.trim())
  .filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (curl, Postman, server-to-server)
    if (!origin) return callback(null, true);
    if (ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
    callback(new Error(`CORS: origin '${origin}' not allowed.`));
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.json({ limit: "10mb" }));

// ── Rate Limiting ──────────────────────────────────────────────
const scanLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || "15") * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || "20"),
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "Too many scan requests from this IP. Please wait before trying again.",
    retryAfter: "15 minutes",
  },
});

// ── File Upload Config ─────────────────────────────────────────
const ALLOWED_EXTENSIONS = [
  ".js", ".jsx", ".ts", ".tsx", ".py", ".php", ".go",
  ".rb", ".java", ".cs", ".cpp", ".c", ".html", ".env",
  ".yml", ".yaml", ".json", ".sh", ".sql",
];

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: MAX_MB * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if ([...ALLOWED_EXTENSIONS, ".zip"].includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${ext} not supported. Allowed: ${ALLOWED_EXTENSIONS.join(", ")}, .zip`));
    }
  },
});

// ── AI System Prompt ───────────────────────────────────────────
const SYSTEM_PROMPT = `You are SecureGuard AI, an elite cybersecurity analysis engine built for a B.Tech final year project. Analyze the provided code and identify ALL security vulnerabilities with expert-level precision.

Return ONLY a valid JSON object (no markdown, no backticks, no text outside JSON) with this exact structure:
{
  "score": <number 0-100, where 100 is perfectly secure>,
  "language": "<detected language/framework>",
  "summary": "<2-3 sentence executive summary of overall security posture>",
  "vulnerabilities": [
    {
      "id": "VULN-001",
      "title": "<short descriptive title>",
      "severity": "<critical|high|medium|low|info>",
      "category": "<e.g. SQL Injection, XSS, Command Injection, Hardcoded Credentials, IDOR, Auth Bypass, Path Traversal, CSRF, Insecure Deserialization, Information Disclosure, etc>",
      "line": <line number as integer, or null if not applicable>,
      "description": "<detailed technical explanation of the vulnerability>",
      "exploit": "<concrete step-by-step attack scenario showing how an attacker would exploit this>",
      "fix": "<complete corrected code snippet with explanation>",
      "cwe": "<CWE ID e.g. CWE-89>",
      "owasp": "<OWASP Top 10 category e.g. A03:2021 - Injection>"
    }
  ],
  "suggestions": [
    {
      "id": "SUG-001",
      "title": "<improvement title>",
      "category": "<Authentication|Authorization|Input Validation|Encryption|Logging|Rate Limiting|Security Headers|Error Handling|Dependency Management|etc>",
      "priority": "<high|medium|low>",
      "description": "<detailed explanation of what to add and why it improves security>",
      "implementation": "<ready-to-use code snippet for implementation>"
    }
  ],
  "owasp_categories": ["<list of all relevant OWASP Top 10 categories found>"],
  "stats": {
    "lines_analyzed": <integer>,
    "critical": <count>,
    "high": <count>,
    "medium": <count>,
    "low": <count>,
    "info": <count>
  }
}

Scoring guide: 0-20 = critically vulnerable, 21-40 = high risk, 41-60 = medium risk, 61-80 = low risk, 81-100 = secure.
Be exhaustive. Find every real vulnerability. Order vulnerabilities from most to least severe.`;

// ── Helper: extract text from ZIP ──────────────────────────────
function extractZipCode(buffer, filename) {
  const zip = new AdmZip(buffer);
  const entries = zip.getEntries();
  const files = [];
  let totalChars = 0;
  const MAX_CHARS = 80000;

  for (const entry of entries) {
    if (entry.isDirectory) continue;
    const ext = path.extname(entry.entryName).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) continue;
    if (totalChars >= MAX_CHARS) break;

    try {
      const content = entry.getData().toString("utf8");
      const snippet = content.slice(0, MAX_CHARS - totalChars);
      files.push(`\n// ═══ FILE: ${entry.entryName} ═══\n${snippet}`);
      totalChars += snippet.length;
    } catch (_) {}
  }

  if (!files.length) throw new Error("No supported code files found in ZIP.");
  return files.join("\n");
}

// ── Routes ─────────────────────────────────────────────────────

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    version: "1.0.0",
    project: "SecureGuard AI",
    timestamp: new Date().toISOString(),
  });
});

// Scan from pasted code (text body)
app.post("/api/scan/code", scanLimiter, async (req, res) => {
  try {
    const { code, projectName = "untitled" } = req.body;
    if (!code || typeof code !== "string") {
      return res.status(400).json({ error: "No code provided." });
    }
    if (code.length > 80000) {
      return res.status(400).json({ error: "Code too large. Max 80,000 characters." });
    }

    const result = await runAnalysis(code, projectName);
    res.json(result);
  } catch (err) {
    console.error("Scan error:", err.message);
    res.status(500).json({ error: err.message || "Analysis failed." });
  }
});

// Scan from uploaded file
app.post("/api/scan/file", scanLimiter, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const ext = path.extname(req.file.originalname).toLowerCase();
    let code;

    if (ext === ".zip") {
      code = extractZipCode(req.file.buffer, req.file.originalname);
    } else {
      code = req.file.buffer.toString("utf8");
    }

    if (!code.trim()) return res.status(400).json({ error: "File appears to be empty." });

    const result = await runAnalysis(code, req.file.originalname);
    res.json(result);
  } catch (err) {
    console.error("File scan error:", err.message);
    res.status(500).json({ error: err.message || "File analysis failed." });
  }
});

// Core AI analysis function
async function runAnalysis(code, projectName) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "your_anthropic_api_key_here") {
    throw new Error("ANTHROPIC_API_KEY is not set. Please add it to your .env file.");
  }

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      messages: [{
        role: "user",
        content: `Analyze this code for ALL security vulnerabilities.\nProject: "${projectName}"\nCode length: ${code.length} characters\n\n\`\`\`\n${code}\n\`\`\``,
      }],
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(`Anthropic API error ${response.status}: ${errBody}`);
  }

  const data = await response.json();
  const text = data.content?.map(b => b.text || "").join("") || "";
  const cleaned = text.replace(/```json|```/g, "").trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error("Failed to parse AI response. Please try again.");
  }
}

// ── Error Handler ──────────────────────────────────────────────
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: `File too large. Maximum size is ${MAX_MB}MB.` });
  }
  console.error("Unhandled error:", err.message);
  res.status(500).json({ error: err.message || "Internal server error." });
});

// ── Start ──────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🛡  SecureGuard AI Server running on http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health`);
  const keySet = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== "your_anthropic_api_key_here";
  console.log(`   API Key: ${keySet ? "✓ configured" : "✗ NOT SET — add to .env file"}\n`);
});
