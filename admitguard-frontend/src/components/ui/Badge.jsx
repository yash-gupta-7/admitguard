import { cn } from "../../lib/utils";

export function Badge({ children, variant = "default", className, ...props }) {
    const variants = {
        default: "bg-gray-100 text-gray-800 border-gray-200",
        success: "bg-[hsl(var(--success-bg))] text-[hsl(var(--success))] border-[hsl(var(--success))/20]",
        warning: "bg-[hsl(var(--warning-bg))] text-[hsl(var(--warning))] border-[hsl(var(--warning))/20]",
        danger: "bg-[hsl(var(--danger-bg))] text-[hsl(var(--danger))] border-[hsl(var(--danger))/20]",
        info: "bg-[hsl(var(--info-bg))] text-[hsl(var(--info))] border-[hsl(var(--info))/20]",
        pending: "bg-[hsl(var(--pending))] text-[hsl(var(--pending-fg))] border-[hsl(var(--pending-fg))/20]",
        interview: "bg-[hsl(var(--interview-bg))] text-[hsl(var(--interview))] border-[hsl(var(--interview))/20]",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border text-nowrap",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
