import { Outlet, Link } from "react-router-dom";
import { Moon, Sun, LogIn } from "lucide-react";
import { useState, useEffect } from "react";

export function PublicLayout() {
    const [isDark, setIsDark] = useState(() => {
        return localStorage.getItem("admitguard_theme") === "dark";
    });

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("admitguard_theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("admitguard_theme", "light");
        }
    }, [isDark]);

    return (
        <div className="min-h-screen border-t-4 border-t-[hsl(var(--primary))] bg-[hsl(var(--background))]">
            <header className="h-16 flex items-center justify-between px-6 lg:px-12 border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]">
                <div className="font-bold text-xl tracking-tight text-[hsl(var(--foreground))]">
                    Admit<span className="text-[hsl(var(--primary))]">Guard</span>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] rounded-full transition-colors"
                        title="Toggle Dark Mode"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <Link
                        to="/admin"
                        className="flex items-center gap-2 text-sm font-medium bg-[hsl(var(--muted))] hover:bg-[hsl(var(--border))] text-[hsl(var(--foreground))] px-4 py-2 rounded-lg transition-colors border border-[hsl(var(--border))]"
                    >
                        <LogIn size={16} />
                        Login
                    </Link>
                </div>
            </header>
            <main className="py-12">
                <Outlet />
            </main>
        </div>
    );
}
