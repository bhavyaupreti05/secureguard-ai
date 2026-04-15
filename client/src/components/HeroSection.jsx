import { motion } from "framer-motion";
import { Zap, Upload, ChevronRight, Shield, Lock, Eye } from "lucide-react";
import { Button } from "./ui/Button";

/* ── Animated stat pill ─────────────────────────────────── */
function StatPill({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-xl
      bg-surface border border-border">
      <Icon size={14} className={color} />
      <span className="text-xs text-muted">{label}</span>
      <span className={`text-xs font-mono font-bold ${color}`}>{value}</span>
    </div>
  );
}

/**
 * HeroSection — full hero with headline, subheading, and CTA buttons
 * Only shown when no scan result is present
 */
export default function HeroSection({ onScanClick, onUploadClick }) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full
          bg-primary/5 blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full
          bg-purple-500/5 blur-[80px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Pre-headline badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            bg-primary/10 border border-primary/20 text-primary text-xs font-medium">
            <Shield size={12} />
            AI-powered Security Analysis · OWASP Top 10
            <ChevronRight size={12} />
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-center text-4xl sm:text-5xl md:text-6xl font-bold
            leading-tight tracking-tight mb-5"
        >
          Find & Fix{" "}
          <span className="gradient-text">Security Vulnerabilities</span>
          <br />
          <span className="text-white">Instantly</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-muted text-lg md:text-xl max-w-2xl
            mx-auto mb-10 leading-relaxed"
        >
          AI-powered scanner detects SQL injection, XSS, command injection & more.
          Get detailed fixes in seconds.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
        >
          <Button
            variant="primary"
            size="lg"
            onClick={onScanClick}
            className="w-full sm:w-auto text-base px-8 gap-2"
          >
            <Zap size={18} />
            Scan Code Now
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onUploadClick}
            className="w-full sm:w-auto text-base px-8 gap-2"
          >
            <Upload size={18} />
            Upload File
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <StatPill icon={Shield} label="OWASP Categories" value="10" color="text-primary" />
          <StatPill icon={Zap}    label="Scan Time"        value="~5s" color="text-accent" />
          <StatPill icon={Lock}   label="Severity Levels"  value="5"   color="text-purple-400" />
          <StatPill icon={Eye}    label="AI Model"         value="Claude" color="text-yellow-400" />
        </motion.div>
      </div>
    </div>
  );
}
