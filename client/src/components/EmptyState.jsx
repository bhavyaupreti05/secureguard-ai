import { motion } from "framer-motion";
import { FileCode2, ShieldCheck, Sparkles } from "lucide-react";

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-black/10 bg-white px-4 py-4 text-left">
      <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={16} />
      </div>
      <div>
        <div className="text-sm font-semibold text-neutral-900">{title}</div>
        <div className="mt-1 text-sm leading-6 text-muted">{desc}</div>
      </div>
    </div>
  );
}

export default function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-card min-h-[500px] p-8 sm:p-10"
    >
      <div className="max-w-md">
        <div className="inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-[11px] font-mono uppercase tracking-[0.28em] text-muted">
          Ready when you are
        </div>
        <h3 className="mt-5 text-3xl font-semibold tracking-tight text-neutral-900">
          Paste code or upload a file to begin.
        </h3>
        <p className="mt-4 text-base leading-7 text-muted">
          The layout is intentionally quiet so the editor and findings stay front
          and center.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        <Feature
          icon={FileCode2}
          title="Single-purpose workspace"
          desc="Editor on the left, results on the right, with less visual noise."
        />
        <Feature
          icon={ShieldCheck}
          title="Readable findings"
          desc="Severity, context, and fixes are grouped into calmer cards."
        />
        <Feature
          icon={Sparkles}
          title="Less AI theater"
          desc="A grounded interface that feels more like a product than a demo."
        />
      </div>
    </motion.div>
  );
}
