import { Outlet, Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, UserCircle, LogOut, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "../lib/utils";

export function OperatorLayout() {
    const [isDark, setIsDark] = useState(false);
    const location = useLocation();

    useEffect(() => {
        if (isDark) document.documentElement.classList.add("dark");
        else document.documentElement.classList.remove("dark");
    }, [isDark]);

    const navItems = [
        { label: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
    ];

    return (
        <div className="min-h-screen bg-[hsl(var(--muted))] flex">
            {/* Sidebar */}
            <aside className="w-64 bg-[hsl(var(--card))] border-r border-[hsl(var(--border))] flex flex-col hidden md:flex">
                <div className="h-16 flex items-center px-6 border-b border-[hsl(var(--border))]">
                    <div className="font-bold text-lg tracking-tight">
                        Admit<span className="text-[hsl(var(--primary))]">Guard</span> Ops
                    </div>
                </div>

                <nav className="p-4 space-y-1 flex-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                                location.pathname === item.path
                                    ? "bg-[hsl(var(--primary))/10] text-[hsl(var(--primary))]"
                                    : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] hover:text-[hsl(var(--foreground))]"
                            )}
                        >
                            {item.icon}
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-[hsl(var(--border))]">
                    <Link to="/admin" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] rounded-md transition-colors">
                        <LogOut size={18} />
                        Sign out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-16 bg-[hsl(var(--card))] border-b border-[hsl(var(--border))] flex items-center justify-between px-6">
                    <div className="md:hidden font-bold">AdmitGuard Ops</div>
                    <div className="flex items-center gap-4 ml-auto">
                        <button
                            onClick={() => setIsDark(!isDark)}
                            className="p-2 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] rounded-full transition-colors"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <div className="flex items-center gap-2 pl-4 border-l border-[hsl(var(--border))] cursor-pointer">
                            <UserCircle size={24} className="text-[hsl(var(--muted-foreground))]" />
                            <span className="text-sm font-medium hidden sm:block">Operator</span>
                        </div>
                    </div>
                </header>

                {/* Scrollable Main */}
                <main className="flex-1 overflow-auto p-6 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
