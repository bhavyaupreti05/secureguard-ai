import { motion } from "framer-motion";
import { ArrowUpRight, Shield } from "lucide-react";
import { LiveBadge } from "./ui/Badge";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-black/5 bg-background/90 backdrop-blur"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white">
              <Shield size={18} className="text-primary" />
            </div>
            <div>
              <div className="text-sm font-mono uppercase tracking-[0.28em] text-muted">
                SecureGuard
              </div>
              <div className="text-lg font-semibold text-neutral-900">
                Security Review Workspace
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LiveBadge />
            <a
              href="https://github.com/bhavyaupreti05/secureguard-ai"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-neutral-900 transition-colors hover:border-black/20"
            >
              View Repo
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
