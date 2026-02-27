import { useState, useEffect } from "react";
import { RULES } from "../../config/rules";
import axios from "axios";
import { User, Mail, Phone, Percent, AlertCircle, ShieldCheck, CheckCircle2, ChevronRight, LayoutDashboard, Send, Calendar, GraduationCap, FileText, CheckSquare, Award } from "lucide-react";

export default function ApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dob: "",
    qualification: "",
    graduationYear: "",
    scoreType: "Percentage",
    scoreValue: "",
    aadhaar: ""
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [rationale, setRationale] = useState("");
  const [exceptionCount, setExceptionCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [rules, setRules] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5002/api/rules")
      .then(res => setRules(res.data))
      .catch(err => console.error("Failed to fetch rules", err));
  }, []);

  const validateField = (name, value, allData) => {
    let fieldErrors = [];
    const ruleSet = RULES[name];
    if (!ruleSet) return [];

    if (ruleSet.hard) {
      ruleSet.hard.forEach(rule => {
        if (!rule.validate(value, allData, rules)) {
          fieldErrors.push({ type: "hard", message: rule.message });
        }
      });
    }

    if (ruleSet.soft) {
      ruleSet.soft.forEach(rule => {
        if (!rule.validate(value, allData, rules)) {
          const msg = typeof rule.message === "function" ? rule.message(rules) : rule.message;
          fieldErrors.push({ type: "soft", message: msg });
        }
      });
    }

    return fieldErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);
    setTouched(prev => ({ ...prev, [name]: true }));

    const newErrors = {};
    let totalSoft = 0;

    Object.keys(updatedData).forEach(field => {
      const v = validateField(field, updatedData[field], updatedData);
      if (v.length > 0) newErrors[field] = v;
      totalSoft += v.filter(x => x.type === "soft").length;
    });

    setErrors(newErrors);
    setExceptionCount(totalSoft);
  };

  const handleSubmit = async () => {
    const allTouched = Object.keys(formData).reduce((acc, curr) => ({ ...acc, [curr]: true }), {});
    setTouched(allTouched);

    let hasHardError = false;
    let softList = [];

    const finalErrors = {};
    let finalSoftCount = 0;

    Object.keys(formData).forEach(field => {
      const validation = validateField(field, formData[field], formData);
      if (validation.length > 0) finalErrors[field] = validation;

      validation.forEach(v => {
        if (v.type === "hard") hasHardError = true;
        if (v.type === "soft") {
          finalSoftCount++;
          softList.push({ field, rule: "Soft Rule", message: v.message });
        }
      });
    });

    setErrors(finalErrors);
    setExceptionCount(finalSoftCount);

    if (hasHardError) {
      alert("Please fix the validation errors before submitting.");
      return;
    }

    if (softList.length > 0 && rationale.length < 15) {
      alert("Rationale must be at least 15 characters since exceptions were triggered.");
      return;
    }

    try {
      await axios.post("http://localhost:5002/api/applications", {
        ...formData,
        graduationYear: Number(formData.graduationYear),
        scoreValue: Number(formData.scoreValue),
        screeningScore: 0,
        interviewStatus: "Pending",
        offerSent: "No",
        exceptions: softList,
        rationale
      });

      setSubmitted(true);
    } catch (err) {
      alert(err.response?.data?.message || err.response?.data?.error || "Submission failed.");
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] p-10 rounded-3xl shadow-xl max-w-md w-full text-center">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-[hsl(var(--success-bg))] mb-6 border border-[hsl(var(--success))/20]">
            <CheckCircle2 className="h-10 w-10 text-[hsl(var(--success))]" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">Success!</h2>
          <p className="text-[hsl(var(--muted-foreground))] mb-6 text-sm">
            Your application has been processed and stored.
          </p>
          <button
            onClick={() => {
              setFormData({
                fullName: "", email: "", phone: "", dob: "", qualification: "",
                graduationYear: "", scoreType: "Percentage", scoreValue: "", aadhaar: ""
              });
              setSubmitted(false); setExceptionCount(0); setRationale(""); setErrors({}); setTouched({});
            }}
            className="w-full bg-[hsl(var(--primary))] text-white py-3 px-4 rounded-xl font-medium shadow hover:opacity-90 transition-opacity"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[hsl(var(--primary))/10] text-[hsl(var(--primary))] text-sm font-semibold mb-4 border border-[hsl(var(--primary))/20]">
          <ShieldCheck size={16} /> Admissions Platform
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
          Candidate Application Form
        </h1>
        <p className="text-[hsl(var(--muted-foreground))] max-w-xl mx-auto">
          Please provide accurate details for parsing by the validation engine.
        </p>
      </div>

      <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField icon={<User size={18} />} label="Full Name" name="fullName" placeholder="Jane Doe" value={formData.fullName} onChange={handleChange} errors={touched.fullName ? errors.fullName : []} />
            <InputField icon={<Mail size={18} />} label="Email Address" name="email" type="email" placeholder="jane.doe@example.com" value={formData.email} onChange={handleChange} errors={touched.email ? errors.email : []} />
            <InputField icon={<Phone size={18} />} label="Phone Number" name="phone" placeholder="9876543210" value={formData.phone} onChange={handleChange} errors={touched.phone ? errors.phone : []} />
            <InputField icon={<Calendar size={18} />} label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} errors={touched.dob ? errors.dob : []} />
            <InputField icon={<User size={18} />} label="Aadhaar Number" name="aadhaar" placeholder="123456789012" value={formData.aadhaar} onChange={handleChange} errors={touched.aadhaar ? errors.aadhaar : []} />

            <div className="md:col-span-2 mt-4 pt-4 border-t border-[hsl(var(--border))]"><h3 className="font-semibold text-lg">Academic History</h3></div>

            <SelectField icon={<GraduationCap size={18} />} label="Highest Qualification" name="qualification" options={["B.Tech", "B.E.", "B.Sc", "BCA", "M.Tech", "M.Sc", "MCA", "MBA"]} value={formData.qualification} onChange={handleChange} errors={touched.qualification ? errors.qualification : []} />
            <InputField icon={<Calendar size={18} />} label="Graduation Year" name="graduationYear" type="number" placeholder="2023" value={formData.graduationYear} onChange={handleChange} errors={touched.graduationYear ? errors.graduationYear : []} />
            <SelectField icon={<Percent size={18} />} label="Score Type" name="scoreType" options={["Percentage", "CGPA"]} value={formData.scoreType} onChange={handleChange} errors={touched.scoreType ? errors.scoreType : []} />
            <InputField icon={<Award size={18} />} label={`Score Value`} name="scoreValue" type="number" step="0.1" placeholder={formData.scoreType === "Percentage" ? "85" : "8.5"} value={formData.scoreValue} onChange={handleChange} errors={touched.scoreValue ? errors.scoreValue : []} />
          </div>

          <div className={`transition-all duration-300 overflow-hidden ${exceptionCount > 0 ? "max-h-64 opacity-100 mt-6" : "max-h-0 opacity-0 mt-0"}`}>
            <div className="bg-[hsl(var(--warning-bg))] rounded-2xl p-5 border border-[hsl(var(--warning))/30]">
              <div className="flex items-center justify-between text-[hsl(var(--warning))] font-semibold mb-3">
                <div className="flex items-center gap-2">
                  <AlertCircle size={18} />
                  <span>System Flags Detected</span>
                </div>
                <div className="bg-[hsl(var(--warning))] text-[hsl(var(--card))] px-2.5 py-0.5 rounded-full text-xs">{exceptionCount} issues</div>
              </div>
              <label className="block text-sm font-medium mb-2 opacity-90">
                Rationale for Approval (Required)
              </label>
              <textarea
                className="w-full bg-[hsl(var(--card))]/50 border border-[hsl(var(--warning))/30] rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--warning))] min-h-[80px]"
                placeholder="Provide a justification for overriding standard academic or demographic rules..."
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-6 border-t border-[hsl(var(--border))]">
            <button
              onClick={handleSubmit}
              className="w-full bg-[hsl(var(--primary))] text-white py-4 px-6 rounded-xl font-medium shadow-sm hover:opacity-90 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              Submit Application to Review
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, errors, type = "text", icon, placeholder, step }) {
  const hasHardError = errors?.some(e => e.type === "hard");
  const hasSoftError = errors?.some(e => e.type === "soft");
  let borderColor = "border-[hsl(var(--border))]";
  let ringColor = "focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))]";
  let iconColor = "text-[hsl(var(--muted-foreground))]";
  if (hasHardError) { borderColor = "border-[hsl(var(--danger))/50]"; ringColor = "focus:ring-[hsl(var(--danger))/30] focus:border-[hsl(var(--danger))]"; iconColor = "text-[hsl(var(--danger))]"; }
  else if (hasSoftError) { borderColor = "border-[hsl(var(--warning))/50]"; ringColor = "focus:ring-[hsl(var(--warning))/30] focus:border-[hsl(var(--warning))]"; iconColor = "text-[hsl(var(--warning))]"; }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 ml-1">{label}</label>
      <div className="relative">
        <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${iconColor} transition-colors`}>{icon}</div>
        <input type={type} step={step} name={name} placeholder={placeholder} value={value} onChange={onChange} className={`w-full ${borderColor} border bg-transparent rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none transition-all ${ringColor}`} />
      </div>
      {errors && errors.length > 0 && (
        <div className="mt-1.5 space-y-1">
          {errors.map((err, index) => (
            <p key={index} className={`text-xs flex items-start gap-1 ${err.type === "hard" ? "text-[hsl(var(--danger))]" : "text-[hsl(var(--warning))]"}`}>
              <AlertCircle size={14} className="mt-0.5 shrink-0" /><span>{err.message}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

function SelectField({ label, name, value, onChange, errors, options, icon }) {
  const hasHardError = errors?.some(e => e.type === "hard");
  const hasSoftError = errors?.some(e => e.type === "soft");
  let borderColor = "border-[hsl(var(--border))]";
  let ringColor = "focus:ring-[hsl(var(--primary))]/30 focus:border-[hsl(var(--primary))]";
  let iconColor = "text-[hsl(var(--muted-foreground))]";
  if (hasHardError) { borderColor = "border-[hsl(var(--danger))/50]"; ringColor = "focus:ring-[hsl(var(--danger))/30] focus:border-[hsl(var(--danger))]"; iconColor = "text-[hsl(var(--danger))]"; }
  else if (hasSoftError) { borderColor = "border-[hsl(var(--warning))/50]"; ringColor = "focus:ring-[hsl(var(--warning))/30] focus:border-[hsl(var(--warning))]"; iconColor = "text-[hsl(var(--warning))]"; }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5 ml-1">{label}</label>
      <div className="relative">
        <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${iconColor} transition-colors`}>{icon}</div>
        <select name={name} value={value} onChange={onChange} className={`w-full ${borderColor} border bg-transparent rounded-lg py-2.5 pl-10 pr-4 text-sm outline-none transition-all ${ringColor} appearance-none`}>
          <option value="" disabled>Select {label}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      {errors && errors.length > 0 && (
        <div className="mt-1.5 space-y-1">
          {errors.map((err, index) => (
            <p key={index} className={`text-xs flex items-start gap-1 ${err.type === "hard" ? "text-[hsl(var(--danger))]" : "text-[hsl(var(--warning))]"}`}>
              <AlertCircle size={14} className="mt-0.5 shrink-0" /><span>{err.message}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}