import { useState } from "react";
import { RULES } from "./config/rules";
import axios from "axios";
import Dashboard from "./Dashboard";
import { User, Mail, Phone, Percent, AlertCircle, ShieldCheck, CheckCircle2, ChevronRight, LayoutDashboard, Send } from "lucide-react";

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    marksPercentage: ""
  });

  const [errors, setErrors] = useState({});
  const [rationale, setRationale] = useState("");
  const [exceptionCount, setExceptionCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [view, setView] = useState("form");

  const validateField = (name, value) => {
    let fieldErrors = [];
    const ruleSet = RULES[name];
    if (!ruleSet) return [];

    if (ruleSet.hard) {
      ruleSet.hard.forEach(rule => {
        if (!rule.validate(value)) {
          fieldErrors.push({ type: "hard", message: rule.message });
        }
      });
    }

    if (ruleSet.soft) {
      ruleSet.soft.forEach(rule => {
        if (!rule.validate(value)) {
          fieldErrors.push({ type: "soft", message: rule.message });
        }
      });
    }

    return fieldErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    const validation = validateField(name, value);
    setErrors({ ...errors, [name]: validation });

    // Recalculate exception count
    let totalSoft = 0;
    Object.keys(updatedData).forEach(field => {
      const v = validateField(field, updatedData[field]);
      totalSoft += v.filter(x => x.type === "soft").length;
    });
    setExceptionCount(totalSoft);
  };

  const handleSubmit = async () => {
    let hasHardError = false;
    let softList = [];

    Object.keys(formData).forEach(field => {
      const validation = validateField(field, formData[field]);
      validation.forEach(v => {
        if (v.type === "hard") hasHardError = true;
        if (v.type === "soft") {
          softList.push({
            field,
            rule: "Soft Rule",
            message: v.message
          });
        }
      });
    });

    if (hasHardError) return;

    if (softList.length > 0 && rationale.length < 15) {
      alert("Rationale must be at least 15 characters.");
      return;
    }

    try {
      await axios.post("http://localhost:5001/api/applications", {
        ...formData,
        marksPercentage: Number(formData.marksPercentage),
        exceptions: softList,
        rationale
      });

      setSubmitted(true);
    } catch (err) {
      alert("Submission failed. Please check backend connection.");
    }
  };

  if (view === "dashboard") {
    return <Dashboard onBack={() => setView("form")} />;
  }
  
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-emerald-50 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        
        <div className="glass-panel p-10 rounded-3xl shadow-2xl max-w-md w-full text-center relative z-10 border border-white/60">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-100 mb-6 shadow-inner">
            <CheckCircle2 className="h-10 w-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Success!
          </h2>
          <p className="text-gray-600 mb-6 text-lg">
            Your application has been processed and stored securely.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 mb-8 border border-gray-100">
            <p className="text-sm font-medium text-gray-500">Exceptions Triggered</p>
            <p className="text-2xl font-bold text-gray-800">{exceptionCount}</p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => { setFormData({fullName: "", email: "", phone: "", marksPercentage: ""}); setSubmitted(false); setExceptionCount(0); setRationale(""); }}
              className="w-full bg-indigo-600 text-white py-3 px-4 rounded-xl font-medium shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
            >
              Submit Another
            </button>
            <button
              onClick={() => setView("dashboard")}
              className="w-full bg-white text-gray-700 py-3 px-4 rounded-xl font-medium border border-gray-200 hover:bg-gray-50 focus:ring-2 focus:ring-indigo-500 transition-all active:scale-95 flex justify-center items-center gap-2"
            >
              <LayoutDashboard size={18} />
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Background Ornaments */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[40rem] h-[40rem] bg-indigo-300/20 rounded-full mix-blend-multiply filter blur-[80px]"></div>
        <div className="absolute bottom-[-15%] right-[-10%] w-[40rem] h-[40rem] bg-rose-300/20 rounded-full mix-blend-multiply filter blur-[80px]"></div>
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-5 gap-8 items-start relative z-10">
        
        {/* Left Side: Branding / Info Panel */}
        <div className="lg:col-span-2 flex flex-col justify-center h-full pt-8 lg:pt-16 lg:pb-16 px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold mb-6 w-fit border border-indigo-200">
            <ShieldCheck size={16} /> Beta Access
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            Intelligent <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              Admissions.
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-md">
            AdmitGuard Validation Engine evaluates candidacies in real-time. Fill out the application and let our rule engine do the rest.
          </p>

          <div className="hidden lg:flex items-center gap-4 mt-auto">
             <button
              onClick={() => setView("dashboard")}
              className="flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors group"
            >
              <div className="p-2 bg-indigo-100 rounded-lg group-hover:bg-indigo-200 transition-colors">
                <LayoutDashboard size={20} />
              </div>
              Go to Analyst Dashboard
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Side: Flow Form */}
        <div className="lg:col-span-3">
          <div className="glass-panel bg-white/80 rounded-3xl p-6 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white relative overflow-hidden">
            {/* Top right mobile dashboard link */}
            <div className="absolute top-6 right-6 lg:hidden">
              <button
                onClick={() => setView("dashboard")}
                className="text-gray-400 hover:text-indigo-600 transition-colors p-2"
                title="Dashboard"
              >
                <LayoutDashboard size={24} />
              </button>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">New Application</h2>
              <p className="text-gray-500 text-sm mt-1">Please provide accurate details for parsing.</p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField icon={<User size={18} />} label="Full Name" name="fullName" placeholder="Jane Doe" value={formData.fullName} onChange={handleChange} errors={errors.fullName} />
                <InputField icon={<Phone size={18} />} label="Phone Number" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} errors={errors.phone} />
              </div>
              
              <InputField icon={<Mail size={18} />} label="Email Address" name="email" type="email" placeholder="jane.doe@example.com" value={formData.email} onChange={handleChange} errors={errors.email} />
              <InputField icon={<Percent size={18} />} label="Marks Percentage" name="marksPercentage" type="number" placeholder="85" value={formData.marksPercentage} onChange={handleChange} errors={errors.marksPercentage} />

              {/* Exception Rationale Area */}
              <div className={`transition-all duration-500 overflow-hidden ${exceptionCount > 0 ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="bg-amber-50 rounded-2xl p-5 border border-amber-200/50">
                  <div className="flex items-center gap-2 text-amber-800 font-semibold mb-3">
                    <AlertCircle size={18} />
                    <span>Exceptions Detected ({exceptionCount})</span>
                  </div>
                  <label className="block text-sm font-medium text-amber-900/80 mb-2">
                    Rationale for Approval Request
                  </label>
                  <textarea
                    className="w-full bg-white/70 border border-amber-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-shadow min-h-[80px] placeholder:text-amber-900/30"
                    placeholder="Provide a justification for overriding standard rules..."
                    value={rationale}
                    onChange={(e) => setRationale(e.target.value)}
                  />
                  <p className="text-xs text-amber-700/70 mt-2 text-right">Min 15 characters</p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gray-900 text-white py-4 px-6 rounded-xl font-semibold shadow-lg shadow-gray-900/20 hover:bg-indigo-600 hover:shadow-indigo-600/20 focus:ring-4 focus:ring-indigo-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                >
                  Submit Application
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, errors, type = "text", icon, placeholder }) {
  const hasHardError = errors?.some(e => e.type === "hard");
  const hasSoftError = errors?.some(e => e.type === "soft");
  
  let borderColor = "border-gray-200";
  let ringColor = "focus:ring-indigo-500 focus:border-indigo-500";
  let iconColor = "text-gray-400";
  
  if (hasHardError) {
    borderColor = "border-red-300";
    ringColor = "focus:ring-red-500 focus:border-red-500";
    iconColor = "text-red-400";
  } else if (hasSoftError) {
    borderColor = "border-amber-300";
    ringColor = "focus:ring-amber-500 focus:border-amber-500";
    iconColor = "text-amber-400";
  } else if (value.length > 0) {
    borderColor = "border-emerald-200";
    iconColor = "text-emerald-500";
  }

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
        {label}
      </label>
      <div className="relative">
        <div className={`absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none ${iconColor} transition-colors`}>
          {icon}
        </div>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full ${borderColor} border bg-gray-50/50 rounded-xl py-3 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all ${ringColor} hover:bg-white`}
        />
      </div>
      
      {/* Errors Display */}
      {errors && errors.length > 0 && (
        <div className="mt-2 space-y-1">
          {errors.map((err, index) => (
            <p
              key={index}
              className={`text-xs flex items-start gap-1 ${
                err.type === "hard" ? "text-red-600" : "text-amber-600"
              }`}
            >
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <span>{err.message}</span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;