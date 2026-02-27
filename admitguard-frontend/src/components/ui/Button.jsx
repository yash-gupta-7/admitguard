import { cn } from "../../lib/utils";

export function Button({ className, variant = "primary", ...props }) {
    const variants = {
        primary: "bg-[hsl(var(--primary))] text-white hover:opacity-90 shadow-sm",
        secondary: "bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] hover:bg-[hsl(var(--border))]",
        outline: "border border-[hsl(var(--border))] bg-transparent hover:bg-[hsl(var(--muted))]",
        ghost: "bg-transparent hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
    };

    return (
        <button
            className={cn(
                "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))]/50 disabled:pointer-events-none disabled:opacity-50",
                variants[variant],
                className
            )}
            {...props}
        />
    );
}
