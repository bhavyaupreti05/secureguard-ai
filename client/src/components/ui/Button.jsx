import { cn } from "../../lib/utils";

/**
 * Button — shadcn/ui-style button with variants
 * Variants: primary | ghost | outline | danger
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  loading,
  onClick,
  type = "button",
  ...props
}) {
  const base = [
    "inline-flex items-center justify-center gap-2 font-semibold",
    "rounded-xl transition-all duration-200 select-none",
    "focus:outline-none focus:ring-2 focus:ring-primary/20",
    "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
  ].join(" ");

  const variants = {
    primary: "bg-primary text-white btn-glow hover:opacity-95 active:scale-[0.98]",
    ghost: "bg-transparent text-muted hover:text-neutral-900 hover:bg-black/[0.03] active:scale-[0.98]",
    outline: "bg-transparent text-neutral-900 border border-border hover:border-neutral-900/30 hover:bg-black/[0.02] active:scale-[0.98]",
    danger: "bg-danger/10 text-danger border border-danger/20 hover:bg-danger/20 active:scale-[0.98]",
    accent: "bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 active:scale-[0.98]",
    dark: "bg-surface text-neutral-900 border border-border hover:bg-white active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
    xl: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          {children}
        </>
      ) : children}
    </button>
  );
}
