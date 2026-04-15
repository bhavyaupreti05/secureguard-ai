import { motion } from "framer-motion";
import { Shield, Zap, Lock } from "lucide-react";

/**
 * EmptyState — shown in the right panel before first scan
 */
export default function EmptyState() {
  const features = [
    { icon: Shield,   label: "OWASP Top 10 Detection",       desc: "SQL Injection, XSS, CSRF & more" },
    { icon: Zap,      label: "AI-Powered Patch Generation",  desc: "Ready-to-use code fixes" },
    { icon: Lock,     label: "Security Score",               desc: "0–100 risk assessment" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-[500px]
        glass-card p-10 text-center"
    >
      {/* Animated shield icon */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(59,130,246,0.2)",
            "0 0 40px rgba(59,130,246,0.4)",
            "0 0 20px rgba(59,130,246,0.2)",
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-purple-600
          flex items-center justify-center mb-6"
      >
        <Shield size={36} className="text-white" />
      </motion.div>

      <h3 className="text-xl font-bold text-white mb-2">
        Ready to Scan
      </h3>
      <p className="text-muted text-sm max-w-xs mb-8 leading-relaxed">
        Paste your code or upload a file on the left. AI will analyze it
        for security vulnerabilities and generate fixes.
      </p>

      {/* Feature list */}
      <div className="w-full space-y-3">
        {features.map(({ icon: Icon, label, desc }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl
              bg-white/[0.03] border border-border text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20
              flex items-center justify-center flex-shrink-0">
              <Icon size={15} className="text-primary" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">{label}</div>
              <div className="text-[11px] text-muted">{desc}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Supported files */}
      <div className="mt-6 pt-5 border-t border-border w-full">
        <p className="text-[11px] text-muted mb-2 font-mono tracking-wide">
          SUPPORTED FILE TYPES
        </p>
        <div className="flex flex-wrap gap-1 justify-center">
          {[".js",".ts",".py",".php",".go",".rb",".java",".html",".sql",".zip"].map(ext => (
            <span key={ext} className="px-2 py-0.5 text-[10px] font-mono
              bg-surface border border-border text-muted rounded">
              {ext}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
