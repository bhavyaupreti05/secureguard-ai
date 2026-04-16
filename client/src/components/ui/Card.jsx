import { cn } from "../../lib/utils";

/**
 * Card — glassmorphism-style card wrapper
 */
export function Card({ children, className, hover = false, ...props }) {
  return (
    <div
      className={cn(
        "glass-card",
        hover && "transition-all duration-200 hover:border-primary/30 hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * CardHeader — card header with title + optional action
 */
export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("flex items-center justify-between p-5 border-b border-border", className)}>
      <div>
        <h3 className="text-neutral-900 font-semibold text-sm">{title}</h3>
        {subtitle && <p className="text-muted text-xs mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

/**
 * CardBody — card content wrapper
 */
export function CardBody({ children, className }) {
  return (
    <div className={cn("p-5", className)}>
      {children}
    </div>
  );
}
