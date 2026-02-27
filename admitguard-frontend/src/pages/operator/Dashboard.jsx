import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Users, AlertTriangle, Activity, Briefcase, Search, ArrowRight } from "lucide-react";
import { Card, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Input } from "../../components/ui/Input";

export default function OperatorDashboard({ adminMode = false }) {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        axios
            .get("http://localhost:5002/api/applications")
            .then(res => {
                setApplications(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load applications", err);
                setLoading(false);
            });
    }, []);

    const total = applications.length;
    const withExceptions = applications.filter(a => a.exceptionCount > 0).length;
    const pendingCount = applications.filter(a => a.finalStatus === "Pending" || a.finalStatus === "Manual Review").length;
    const exceptionRate = total > 0 ? ((withExceptions / total) * 100).toFixed(1) : 0;

    const filteredApps = applications.filter(a =>
        a.fullName.toLowerCase().includes(search.toLowerCase()) ||
        a.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Compliance Dashboard</h1>
                <p className="text-[hsl(var(--muted-foreground))] text-sm mt-1">
                    Review and process candidate applications against institution rules.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={<Users size={20} className="text-blue-500" />} title="Total Submissions" value={total} />
                <StatCard icon={<AlertTriangle size={20} className="text-orange-500" />} title="With Exceptions" value={withExceptions} />
                <StatCard icon={<Activity size={20} className="text-emerald-500" />} title="Exception Rate" value={`${exceptionRate}%`} />
                <StatCard icon={<Briefcase size={20} className="text-purple-500" />} title="Pending Review" value={pendingCount} />
            </div>

            <Card>
                <div className="p-4 border-b border-[hsl(var(--border))] flex items-center justify-between">
                    <h2 className="text-base font-semibold">Recent Applications</h2>
                    <div className="relative max-w-xs w-full">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-[hsl(var(--muted-foreground))]" />
                        <Input
                            type="search"
                            placeholder="Search candidate..."
                            className="pl-9 h-9"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-[hsl(var(--muted-foreground))] uppercase bg-[hsl(var(--muted))/50]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Candidate Info</th>
                                <th className="px-6 py-4 font-medium text-center">Score</th>
                                <th className="px-6 py-4 font-medium text-center">Exceptions</th>
                                <th className="px-6 py-4 font-medium">Interview</th>
                                <th className="px-6 py-4 font-medium">Final Status</th>
                                <th className="px-6 py-4 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[hsl(var(--border))]">
                            {loading ? (
                                <tr><td colSpan={6} className="text-center py-10 text-[hsl(var(--muted-foreground))]">Loading data...</td></tr>
                            ) : filteredApps.length === 0 ? (
                                <tr><td colSpan={6} className="text-center py-10 text-[hsl(var(--muted-foreground))]">No applications match your search.</td></tr>
                            ) : (
                                filteredApps.map(app => (
                                    <tr key={app._id} className="hover:bg-[hsl(var(--muted))/50] transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold">{app.fullName}</div>
                                            <div className="text-[hsl(var(--muted-foreground))] text-xs mt-0.5">{app.email}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="font-medium">{app.scoreValue}</span>
                                            <span className="text-[hsl(var(--muted-foreground))] text-xs ml-1">
                                                {app.scoreType === "Percentage" ? "%" : "CGPA"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {app.exceptionCount > 0 ? (
                                                <span className="inline-flex items-center justify-center bg-orange-100 text-orange-700 font-bold h-6 w-6 rounded-full text-xs">
                                                    {app.exceptionCount}
                                                </span>
                                            ) : (
                                                <span className="text-[hsl(var(--muted-foreground))]">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <InterviewBadge status={app.interviewStatus} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={app.finalStatus} />
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                to={adminMode ? `/admin/application/${app._id}` : `/op/application/${app._id}`}
                                                className="inline-flex items-center justify-center p-2 rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--primary))/10] hover:text-[hsl(var(--primary))] transition-colors"
                                            >
                                                <ArrowRight size={16} />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}

function StatCard({ title, value, icon }) {
    return (
        <Card>
            <CardContent className="p-6 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg bg-[hsl(var(--muted))] flex items-center justify-center">
                    {icon}
                </div>
                <div>
                    <p className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{title}</p>
                    <p className="text-2xl font-bold tracking-tight mt-0.5">{value}</p>
                </div>
            </CardContent>
        </Card>
    );
}

export function StatusBadge({ status }) {
    if (status === "Approved") return <Badge variant="success">Approved</Badge>;
    if (status === "Rejected") return <Badge variant="danger">Rejected</Badge>;
    if (status === "Manual Review") return <Badge variant="warning">Action Required</Badge>;
    return <Badge variant="pending">{status || "Pending"}</Badge>;
}

function InterviewBadge({ status }) {
    if (status === "Cleared") return <Badge variant="success">Cleared</Badge>;
    if (status === "Waitlisted") return <Badge variant="info">Waitlisted</Badge>;
    if (status === "Rejected") return <Badge variant="danger">Rejected</Badge>;
    return <Badge variant="default">{status || "Pending"}</Badge>;
}
