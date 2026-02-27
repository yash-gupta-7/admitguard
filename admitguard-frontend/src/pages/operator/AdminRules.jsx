import { useState, useEffect } from "react";
import axios from "axios";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";

export default function AdminRules() {
    const [rules, setRules] = useState({
        minGradYear: 2015,
        maxGradYear: 2025,
        minPercentage: 60,
        minCGPA: 6.0,
        exceptionThreshold: 2,
        minScreeningScore: 40
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchRules();
    }, []);

    const fetchRules = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:5002/api/rules");
            setRules(res.data);
        } catch (err) {
            console.error("Failed to fetch rules", err);
            toast.error("Failed to load system rules");
        } finally {
            setLoading(false);
        }
    };

    const [showSuccess, setShowSuccess] = useState(false);

    const handleSave = async (fieldGroups) => {
        setSaving(true);
        try {
            const dataToUpdate = {};
            fieldGroups.forEach(field => {
                dataToUpdate[field] = rules[field];
            });

            await axios.patch("http://localhost:5002/api/rules", dataToUpdate);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2500);
            toast.success("Configuration updated successfully");
        } catch (err) {
            console.error("Save failed", err);
            toast.error("Failed to update configuration");
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setRules(prev => ({ ...prev, [name]: Number(value) }));
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p>Loading system configuration...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold tracking-tight">System Rules Configuration</h1>
            <p className="text-[hsl(var(--muted-foreground))]">Configure automatic acceptance logic and evaluation metrics.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Graduation Year Constraint</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm">Candidates graduating outside this window require manual rationale review.</p>
                        <div className="flex gap-4 items-center">
                            <select
                                name="minGradYear"
                                value={rules.minGradYear}
                                onChange={handleChange}
                                className="h-10 rounded-md border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm"
                            >
                                {[2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020].map(yr => (
                                    <option key={yr} value={yr}>{yr}</option>
                                ))}
                            </select>
                            <span>to</span>
                            <select
                                name="maxGradYear"
                                value={rules.maxGradYear}
                                onChange={handleChange}
                                className="h-10 rounded-md border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm"
                            >
                                {[2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030].map(yr => (
                                    <option key={yr} value={yr}>{yr}</option>
                                ))}
                            </select>
                            <Button variant="outline" size="sm" onClick={() => handleSave(['minGradYear', 'maxGradYear'])} disabled={saving}>
                                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} className="mr-2" />}
                                Save
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Academic Score Requirements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm">Minimum percentage and CGPA for automatic eligibility.</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">Min Percentage (%)</label>
                                <Input type="number" name="minPercentage" value={rules.minPercentage} onChange={handleChange} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">Min CGPA</label>
                                <Input type="number" step="0.1" name="minCGPA" value={rules.minCGPA} onChange={handleChange} />
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => handleSave(['minPercentage', 'minCGPA'])} disabled={saving}>
                            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} className="mr-2" />}
                            Update Score Rules
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Exception & Screening Thresholds</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-sm">Thresholds for manual review triggers.</p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">Exception Limit</label>
                                <Input type="number" name="exceptionThreshold" value={rules.exceptionThreshold} onChange={handleChange} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-medium uppercase text-[hsl(var(--muted-foreground))]">Min Screening</label>
                                <Input type="number" name="minScreeningScore" value={rules.minScreeningScore} onChange={handleChange} />
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => handleSave(['exceptionThreshold', 'minScreeningScore'])} disabled={saving}>
                            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} className="mr-2" />}
                            Update Thresholds
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {showSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] p-8 rounded-2xl shadow-2xl scale-in-center text-center max-w-xs w-full mx-4">
                        <div className="mx-auto w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-4">
                            <span className="text-emerald-600 dark:text-emerald-400 text-2xl font-bold">✓</span>
                        </div>
                        <h3 className="text-lg font-bold">Success!</h3>
                        <p className="text-sm text-[hsl(var(--muted-foreground))] mt-2">System configurations have been updated and are now live for all users.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
