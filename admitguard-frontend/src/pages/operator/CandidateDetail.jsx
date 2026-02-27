// Stub until full backend support, focusing on UI presentation per prompt specs.
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, FileText, CheckCircle2, History, AlertTriangle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function CandidateDetail() {
    const { id } = useParams();

    // Mock data mapping to spec attributes.
    const app = {
        fullName: "Jane Doe",
        email: "jane.doe@example.com",
        phone: "9876543210",
        dob: "2000-05-14",
        qualification: "B.Tech",
        graduationYear: 2022,
        scoreType: "Percentage",
        scoreValue: 75,
        screeningScore: 45,
        interviewStatus: "Cleared",
        aadhaar: "123456789012",
        offerSent: "No",
        exceptionCount: 2,
        exceptions: [
            { field: "graduationYear", message: "Graduation year requires rationale." },
            { field: "screeningScore", message: "Score flagged for secondary review." }
        ],
        rationale: "Candidate had an extended gap year due to medical reasons, properly documented in uploaded files.",
        finalStatus: "Manual Review"
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">
                    <ArrowLeft size={16} /> Back to Compliance Dashboard
                </Link>
                <Badge variant={app.finalStatus === "Manual Review" ? "warning" : "pending"}>
                    {app.finalStatus}
                </Badge>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Col: Core Information */}
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader className="border-b border-[hsl(var(--border))]">
                            <CardTitle>Candidate Profile</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Applicant Name</label>
                                <span className="font-semibold text-base">{app.fullName}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Contact Info</label>
                                <span>{app.email}</span><br />
                                <span className="text-[hsl(var(--muted-foreground))]">{app.phone}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Academic Qualification</label>
                                <span className="font-medium">{app.qualification} ({app.graduationYear})</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Score ({app.scoreType})</label>
                                <span className="font-bold text-base">{app.scoreValue}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Date of Birth</label>
                                <span>{app.dob}</span>
                            </div>
                            <div>
                                <label className="text-[hsl(var(--muted-foreground))] font-medium block">Govt Aadhaar</label>
                                <span className="font-mono">{app.aadhaar}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {app.exceptionCount > 0 && (
                        <Card className="border-orange-200 shadow-sm shadow-orange-100 dark:border-orange-900/50 dark:shadow-none">
                            <CardContent className="pt-6 px-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="bg-orange-100 text-orange-600 p-2 rounded-full mt-1 shrink-0">
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-orange-800 dark:text-orange-400">Exceptions Detected ({app.exceptionCount})</h3>
                                        <ul className="mt-2 space-y-2">
                                            {app.exceptions.map((ex, i) => (
                                                <li key={i} className="text-sm bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300 px-3 py-2 rounded-md">
                                                    <strong className="font-medium mr-2">{ex.field}:</strong> {ex.message}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <label className="text-sm font-semibold text-[hsl(var(--muted-foreground))] block mb-2">Student Rationale for Review</label>
                                    <div className="bg-[hsl(var(--muted))] p-4 rounded-lg text-sm border border-[hsl(var(--border))] leading-relaxed italic">
                                        "{app.rationale}"
                                    </div>
                                </div>

                            </CardContent>
                        </Card>
                    )}

                    <Card>
                        <CardHeader className="border-b border-[hsl(var(--border))] flex flex-row items-center justify-between pb-4">
                            <CardTitle>Uploaded Documents</CardTitle>
                            <Badge variant="default">2 Files Validated</Badge>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-3">
                            <div className="flex items-center justify-between p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] hover:bg-[hsl(var(--muted))] transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <FileText size={18} className="text-[hsl(var(--muted-foreground))]" />
                                    <span className="text-sm font-medium">10th_MarkSheet.pdf</span>
                                </div>
                                <span className="text-xs text-[hsl(var(--muted-foreground))]">1.2 MB</span>
                            </div>
                            <div className="flex items-center justify-between p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] hover:bg-[hsl(var(--muted))] transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <FileText size={18} className="text-[hsl(var(--muted-foreground))]" />
                                    <span className="text-sm font-medium">BTech_Degree.pdf</span>
                                </div>
                                <span className="text-xs text-[hsl(var(--muted-foreground))]">3.4 MB</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Col: Operations */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader className="bg-[hsl(var(--muted))/50] border-b border-[hsl(var(--border))]">
                            <CardTitle className="text-base flex justify-between items-center">
                                Decision Center
                                <CheckCircle2 size={18} className="text-[hsl(var(--primary))]" />
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">Screening Test Score</label>
                                <Input type="number" defaultValue={app.screeningScore} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium">Interview Status</label>
                                <select className="w-full flex h-10 rounded-md border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))]/30">
                                    <option value="Cleared">Cleared</option>
                                    <option value="Waitlisted">Waitlisted</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-medium flex items-center justify-between">
                                    Offer Letter Prepared & Sent?
                                    <select className="text-xs ml-2 rounded border border-[hsl(var(--border))] p-1">
                                        <option value="No">No</option>
                                        <option value="Yes">Yes</option>
                                    </select>
                                </label>
                            </div>
                            <hr className="border-[hsl(var(--border))] my-4" />
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[hsl(var(--foreground))]">Final Conclusion</label>
                                <select className="w-full flex h-10 rounded-md border-2 border-[hsl(var(--primary))/20] bg-[hsl(var(--primary))/5] px-3 py-2 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--primary))]">
                                    <option value="Manual Review">Needs Review</option>
                                    <option value="Approved">Approve Application</option>
                                    <option value="Rejected">Reject Application</option>
                                </select>
                            </div>
                            <Button className="w-full mt-4">Save Operator Changes</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3 border-b border-[hsl(var(--border))]">
                            <CardTitle className="text-base flex items-center gap-2">
                                <History size={16} /> Audit Timeline
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[hsl(var(--border))] before:to-transparent">
                                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white bg-green-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    </div>
                                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm ml-4 md:ml-0 md:group-odd:mr-4">
                                        <time className="text-xs text-[hsl(var(--muted-foreground))] font-medium uppercase tracking-wider mb-1 block">10 mins ago</time>
                                        <div className="text-sm font-medium">Final Decision Evaluated</div>
                                        <div className="text-xs text-[hsl(var(--muted-foreground))]">By System Auto-Rules</div>
                                    </div>
                                </div>
                                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                    <div className="flex items-center justify-center w-6 h-6 rounded-full border border-white bg-blue-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                    </div>
                                    <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-sm ml-4 md:ml-0 md:group-odd:mr-4">
                                        <time className="text-xs text-[hsl(var(--muted-foreground))] font-medium uppercase tracking-wider mb-1 block">15 mins ago</time>
                                        <div className="text-sm font-medium">Application Submitted</div>
                                        <div className="text-xs text-[hsl(var(--muted-foreground))]">By Jane Doe (Student)</div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
