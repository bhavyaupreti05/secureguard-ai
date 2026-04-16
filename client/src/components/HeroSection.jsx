import { motion } from "framer-motion";
import { ArrowRight, Upload } from "lucide-react";
import { Button } from "./ui/Button";

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white px-4 py-3">
      <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-muted">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold text-neutral-900">{value}</div>
    </div>
  );
}

export default function HeroSection({ onScanClick, onUploadClick }) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card overflow-hidden"
      >
        <div className="grid gap-10 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="max-w-2xl">
            <div className="inline-flex rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.28em] text-primary">
              Manual-feeling, focused interface
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight text-neutral-900">
              Review code with a{" "}
              <span className="gradient-text">clearer, calmer</span> workspace.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-8 text-muted">
              A minimal surface for scanning source files, reading findings, and
              keeping the important details in view without the usual AI-product
              clutter.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                variant="primary"
                size="lg"
                onClick={onScanClick}
                className="px-7"
              >
                Start Review
                <ArrowRight size={17} />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={onUploadClick}
                className="px-7"
              >
                Upload File
                <Upload size={17} />
              </Button>
            </div>
          </div>

          <div className="grid gap-3 self-end sm:grid-cols-3 lg:grid-cols-1">
            <Metric label="Focus" value="Minimal layout" />
            <Metric label="Output" value="Readable findings" />
            <Metric label="Style" value="Quiet visual system" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
