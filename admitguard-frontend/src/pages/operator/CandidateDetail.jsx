import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, FileText, CheckCircle2, History, AlertTriangle, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { toast } from "sonner";

export default function CandidateDetail() {
    const { id } = useParams();
    const [app, setApp] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Form state
    const [screeningScore, setScreeningScore] = useState(0);
    const [interviewStatus, setInterviewStatus] = useState("Pending");
    const [offerSent, setOfferSent] = useState("No");
    const [finalStatus, setFinalStatus] = useState("Manual Review");
    const [operatorRemarks, setOperatorRemarks] = useState("");

    const isOpPath = window.location.pathname.startsWith("/op");
    const backLink = isOpPath ? "/op/dashboard" : "/admin/dashboard";

    useEffect(() => {
        setLoading(true);
        axios.get(`http://localhost:5002/api/applications/${id}`)
            .then(res => {
                const data = res.data;
                setApp(data);
                setScreeningScore(data.screeningScore || 0);
                setInterviewStatus(data.interviewStatus || "Pending");
                setOfferSent(data.offerSent || "No");
                setFinalStatus(data.finalStatus || "Manual Review");
                setOperatorRemarks(data.operatorRemarks || "");
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch application", err);
                setLoading(false);
            });
    }, [id]);

    const handleSave = async () => {
        if (finalStatus === "Approved" && interviewStatus !== "Cleared") {
            toast.error("Application can only be approved if the interview is cleared.");
            return;
        }

        setSaving(true);
        try {
            const response = await axios.patch(`http://localhost:5002/api/applications/${id}/review`, {
                finalStatus,
                operatorRemarks,
                screeningScore,
                interviewStatus,
                offerSent
            });
            setApp(response.data);
            toast.success("Changes saved successfully!");
        } catch (error) {
            console.error("Save failed", error);
            const msg = error.response?.data?.message || "Error saving changes. Please try again.";
            toast.error(msg);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-[hsl(var(--muted-foreground))]">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Loading candidate documentation...</p>
            </div>
        );
    }

    if (!app) {
        return (
            <div className="text-center py-20">
                <h2 className="text-xl font-bold">Application not found</h2>
                <Link to={backLink} className="text-blue-500 hover:underline mt-4 inline-block">Return to Dashboard</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <Link to={backLink} className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
                    <ArrowLeft size={16} /> Back to Compliance Dashboard
                </Link>
                <div className="flex items-center gap-3">
                    <Badge variant={app.finalStatus === "Manual Review" ? "warning" : app.finalStatus === "Approved" ? "success" : "pending"}>
                        {app.finalStatus}
                    </Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Col: Core Information & History */}
                <div className="space-y-6">
                    <Card className="overflow-hidden border-none shadow-lg">
                        <CardHeader className="bg-[hsl(var(--primary))/5] border-b border-[hsl(var(--border))]">
                            <CardTitle>Candidate Profile</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Applicant Name</label>
                                <span className="font-semibold text-base">{app.fullName}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Contact Info</label>
                                <span className="font-medium">{app.email}</span><br />
                                <span className="text-[hsl(var(--muted-foreground))]">{app.phone}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Academic Qualification</label>
                                <span className="font-medium">{app.qualification} ({app.graduationYear})</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Score ({app.scoreType})</label>
                                <span className="font-bold text-base text-[hsl(var(--primary))]">{app.scoreValue}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Date of Birth</label>
                                <span>{new Date(app.dob).toLocaleDateString()}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block uppercase text-[10px] tracking-wider mb-1">Govt Aadhaar</label>
                                <span className="font-mono bg-[hsl(var(--muted))] px-2 py-0.5 rounded text-xs">{app.aadhaar}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {app.exceptionCount > 0 && (
                        <Card className="border-orange-200 shadow-sm shadow-orange-100 dark:border-orange-900/50 dark:shadow-none bg-orange-50/30 dark:bg-orange-950/10">
                            <CardContent className="pt-6 px-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="bg-orange-100 text-orange-600 p-2 rounded-full mt-1 shrink-0">
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-orange-800 dark:text-orange-400 uppercase text-xs tracking-widest">Exceptions Detected ({app.exceptionCount})</h3>
                                        <ul className="mt-3 space-y-2">
                                            {app.exceptions.map((ex, i) => (
                                                <li key={i} className="text-sm bg-orange-100/50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300 px-3 py-2 rounded-md border border-orange-200/50">
                                                    <strong className="font-semibold mr-2">{ex.field}:</strong> {ex.message}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {app.rationale && (
                                    <div className="mt-6 border-t border-orange-200/50 pt-4">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-orange-800/60 dark:text-orange-400/60 block mb-2">Student Rationale for Review</label>
                                        <div className="bg-white/50 dark:bg-black/20 p-4 rounded-lg text-sm border border-orange-200/50 leading-relaxed italic">
                                            "{app.rationale}"
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    )}

                    <Card className="border-none shadow-md">
                        <CardHeader className="pb-3 border-b border-[hsl(var(--border))]">
                            <CardTitle className="text-base flex items-center gap-2">
                                <History size={16} className="text-[hsl(var(--muted-foreground))]" /> Audit Timeline
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="relative">
                                        <div className="h-2 w-2 rounded-full bg-blue-600 mt-2 z-10 relative"></div>
                                        <div className="absolute top-4 left-1/2 -translate-x-1/2 h-full w-px bg-[hsl(var(--border))]"></div>
                                    </div>
                                    <div className="pb-2">
                                        <div className="text-[10px] text-[hsl(var(--muted-foreground))] uppercase font-bold tracking-tighter">Initial Submission</div>
                                        <div className="text-sm font-semibold mt-0.5">Application Logged</div>
                                        <div className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{new Date(app.submittedAt).toLocaleString()}</div>
                                    </div>
                                </div>
                                {app.reviewedAt && (
                                    <div className="flex gap-4">
                                        <div className="h-2 w-2 rounded-full bg-emerald-600 mt-2 z-10 relative"></div>
                                        <div>
                                            <div className="text-[10px] text-[hsl(var(--muted-foreground))] uppercase font-bold tracking-tighter">Compliance Review</div>
                                            <div className="text-sm font-semibold mt-0.5">Decision: {app.finalStatus}</div>
                                            <div className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{new Date(app.reviewedAt).toLocaleString()}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Col: Operations */}
                <div className="space-y-6">
                    <Card className="border-2 border-[hsl(var(--primary))/20] shadow-2xl overflow-hidden">
                        <CardHeader className="bg-[hsl(var(--primary))/5] border-b border-[hsl(var(--primary))/10]">
                            <CardTitle className="text-lg flex justify-between items-center">
                                Compliance Decision Center
                                <CheckCircle2 size={20} className="text-[hsl(var(--primary))]" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-8 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Screening Score</label>
                                    <Input
                                        type="number"
                                        value={screeningScore}
                                        onChange={(e) => setScreeningScore(e.target.value)}
                                        className="h-11 font-bold text-lg"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Interview</label>
                                    <select
                                        value={interviewStatus}
                                        onChange={(e) => setInterviewStatus(e.target.value)}
                                        className="w-full flex h-11 rounded-md border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))]/30"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Cleared">Cleared</option>
                                        <option value="Waitlisted">Waitlisted</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-1.5 flex items-center justify-between bg-[hsl(var(--muted))/20] p-4 rounded-xl border border-[hsl(var(--border))]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[hsl(var(--background))] flex items-center justify-center border border-[hsl(var(--border))]">
                                        <FileText size={16} className="text-[hsl(var(--primary))]" />
                                    </div>
                                    <span className="text-sm font-bold">Issue Offer Letter?</span>
                                </div>
                                <select
                                    value={offerSent}
                                    onChange={(e) => setOfferSent(e.target.value)}
                                    className="text-sm font-bold rounded-lg border border-[hsl(var(--border))] px-3 py-1.5 bg-[hsl(var(--background))] outline-none focus:ring-2 focus:ring-[hsl(var(--primary))]/20"
                                >
                                    <option value="No">No</option>
                                    <option value="Yes">Yes</option>
                                </select>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-[hsl(var(--border))]">
                                <label className="text-xs font-extrabold uppercase tracking-[0.2em] text-[hsl(var(--foreground))] block text-center">Implementation Status</label>
                                <select
                                    value={finalStatus}
                                    onChange={(e) => setFinalStatus(e.target.value)}
                                    className="w-full flex h-14 rounded-xl border-2 border-[hsl(var(--primary))/30] bg-[hsl(var(--primary))/5] px-4 py-2 text-lg font-black text-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[hsl(var(--primary))]/10 transition-all appearance-none"
                                >
                                    <option value="Manual Review">MANUAL REVIEW REQUIRED</option>
                                    <option value="Approved">APPROVE APPLICATION</option>
                                    <option value="Rejected">REJECT APPLICATION</option>
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">Compliance Remarks</label>
                                <textarea
                                    value={operatorRemarks}
                                    onChange={(e) => setOperatorRemarks(e.target.value)}
                                    className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))/10] px-4 py-3 text-sm min-h-[140px] focus:ring-2 focus:ring-[hsl(var(--primary))]/20 outline-none transition-all"
                                    placeholder="Add justification for approval/rejection..."
                                />
                            </div>

                            <Button
                                className="w-full h-14 text-lg font-black uppercase tracking-tighter shadow-2xl shadow-[hsl(var(--primary))/30] bg-[hsl(var(--primary))] hover:brightness-110 active:scale-[0.97] transition-all"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? <Loader2 className="animate-spin mr-2" /> : null}
                                {saving ? "Processing..." : "Commit Final Decision"}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
