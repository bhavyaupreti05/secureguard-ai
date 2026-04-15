import { motion } from "framer-motion";
import { Shield, User, Github, Zap } from "lucide-react";
import { LiveBadge } from "./ui/Badge";
import { Button } from "./ui/Button";

/**
 * Navbar — sticky top navigation bar
 * Contains: Logo, LIVE badge, GitHub link, Profile btn
 */
export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-border
        bg-surface/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* ── Logo ── */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center
                bg-gradient-to-br from-primary to-purple-600
                shadow-[0_0_16px_rgba(59,130,246,0.4)]">
                <Shield size={16} className="text-white" />
              </div>
              {/* Glow dot */}
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full
                bg-accent border-2 border-surface animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono font-bold text-sm text-white leading-tight">
                SecureGuard
                <span className="text-primary"> AI</span>
              </span>
              <span className="text-[10px] text-muted leading-tight tracking-wider">
                OWASP Top 10 Scanner
              </span>
            </div>
          </div>

          {/* ── Center pills ── */}
          <div className="hidden md:flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-mono
              bg-purple-500/10 text-purple-400 border border-purple-500/20">
              v2.0 · Claude Sonnet
            </span>
            <LiveBadge />
          </div>

          {/* ── Right actions ── */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                text-xs text-muted border border-border
                hover:border-primary/40 hover:text-white
                transition-all duration-150"
            >
              <Github size={13} />
              <span>GitHub</span>
            </a>
            <Button variant="primary" size="sm" className="gap-1.5">
              <User size={13} />
              <span className="hidden sm:inline">Profile</span>
            </Button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
