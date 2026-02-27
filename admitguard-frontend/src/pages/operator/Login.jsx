import { useState } from "react";
import { Button } from "../../components/ui/Button";
import { Card, CardHeader, CardContent, CardTitle } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { Link, useNavigate } from "react-router-dom";
import { ShieldCheck, ArrowLeft, Mail, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulation logic
        setTimeout(() => {
            if (password !== "welcome123") {
                toast.error("Invalid password. Access Denied.");
                setLoading(false);
                return;
            }

            if (email.includes("admin")) {
                toast.success("Welcome back, Administrator");
                navigate("/admin/dashboard");
            } else if (email.includes("op")) {
                toast.success("Welcome back, Operator");
                navigate("/op/dashboard");
            } else if (email === "yash@admitguard.com") {
                toast.success("Login successful");
                navigate("/admin/dashboard");
            } else {
                toast.error("Invalid email address. Try 'admin@demo.com' or 'op@demo.com'");
            }
            setLoading(false);
        }, 1200);
    };

    return (
        <div className="w-full max-w-sm mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors mb-4">
                <ArrowLeft size={16} /> Back to Student Portal
            </Link>

            <Card className="shadow-2xl border-t-4 border-t-[hsl(var(--primary))] overflow-hidden">
                <CardHeader className="text-center pb-2 pt-8">
                    <div className="mx-auto bg-[hsl(var(--primary))/10] w-14 h-14 rounded-full flex items-center justify-center mb-4 border border-[hsl(var(--primary))/20]">
                        <ShieldCheck className="text-[hsl(var(--primary))] w-7 h-7" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight">Access Control</CardTitle>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">Please enter your system credentials</p>
                </CardHeader>
                <CardContent className="space-y-4 pt-4 pb-8">
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium ml-1">Work Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-[hsl(var(--muted-foreground))]" size={16} />
                                <Input
                                    type="email"
                                    placeholder="name@admitguard.com"
                                    className="pl-10"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium ml-1 flex justify-between">
                                Password
                                <span className="text-xs text-[hsl(var(--primary))] hover:underline cursor-pointer">Forgot?</span>
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-[hsl(var(--muted-foreground))]" size={16} />
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    className="pl-10"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                        <Button
                            type="submit"
                            className="w-full h-11 text-base font-semibold transition-all active:scale-[0.98]"
                            disabled={loading}
                        >
                            {loading ? (
                                <Loader2 className="animate-spin" size={18} />
                            ) : (
                                "Sign In to Dashboard"
                            )}
                        </Button>
                    </form>
                    <p className="text-[10px] text-center text-[hsl(var(--muted-foreground))] uppercase tracking-widest pt-2">
                        SECURE AES-256 ENCRYPTED CHANNEL
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
