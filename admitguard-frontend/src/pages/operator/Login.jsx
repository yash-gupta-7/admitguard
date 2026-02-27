import { Button } from "../../components/ui/Button";
import { Card, CardHeader, CardContent, CardTitle } from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate("/admin/dashboard");
    };

    return (
        <Card className="w-full max-w-sm mx-auto shadow-xl border-t-4 border-t-[hsl(var(--primary))]">
            <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-[hsl(var(--primary))/10] w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <ShieldCheck className="text-[hsl(var(--primary))] w-6 h-6" />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">AdmitGuard Ops</CardTitle>
                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">Sign in to institution control panel</p>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium">Work Email</label>
                        <Input type="email" placeholder="admin@institution.edu" defaultValue="admin@institution.edu" required />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium">Password</label>
                        <Input type="password" placeholder="••••••••" defaultValue="password123" required />
                    </div>
                    <Button type="submit" className="w-full mt-2 h-10">
                        Sign In to Dashboard
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
