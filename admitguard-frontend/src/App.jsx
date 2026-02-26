import { useState } from "react";
import { RULES } from "./config/rules";
import axios from "axios";
import Dashboard from "./dashboard";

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

    await axios.post("http://localhost:5001/api/applications", {
      ...formData,
      marksPercentage: Number(formData.marksPercentage),
      exceptions: softList,
      rationale
    });

    setSubmitted(true);
  };

  if (view === "dashboard") {
    return <Dashboard />;
  }
  
  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            Submission Successful
          </h2>
          <p className="text-gray-600">
            Application has been stored successfully.
          </p>
          <p className="mt-4 text-sm text-gray-500">
            Exceptions Triggered: {exceptionCount}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-xl">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setView("form")}
          className="mr-2 px-4 py-2 bg-gray-200 rounded"
        >
          Form
        </button>
        <button
          onClick={() => setView("dashboard")}
          className="px-4 py-2 bg-gray-800 text-white rounded"
        >
          Dashboard
        </button>
      </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          AdmitGuard Validation Engine
        </h1>

        <div className="space-y-4">

          <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} errors={errors.fullName} />
          <InputField label="Email" name="email" value={formData.email} onChange={handleChange} errors={errors.email} />
          <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} errors={errors.phone} />
          <InputField label="Marks Percentage" name="marksPercentage" type="number" value={formData.marksPercentage} onChange={handleChange} errors={errors.marksPercentage} />

          {exceptionCount > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Rationale for Exception
              </label>
              <textarea
                className="mt-1 w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
              />
            </div>
          )}

          <div className="text-sm text-gray-500">
            Exceptions Triggered: {exceptionCount}
          </div>

          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Application
          </button>

        </div>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, errors, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="mt-1 w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
      />
      {errors &&
        errors.map((err, index) => (
          <p
            key={index}
            className={`text-sm mt-1 ${
              err.type === "hard" ? "text-red-500" : "text-orange-500"
            }`}
          >
            {err.message}
          </p>
        ))}
    </div>
  );
}

export default App;