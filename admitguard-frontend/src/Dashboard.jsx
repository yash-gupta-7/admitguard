import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Users, AlertTriangle, Activity, CheckCircle2, Clock, XCircle } from "lucide-react";

function Dashboard({ onBack }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/applications")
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
  const exceptionRate = total > 0
    ? ((withExceptions / total) * 100).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Top Banner */}
      <div className="bg-indigo-600 pb-24 pt-8 px-6 sm:px-8 lg:px-12 text-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-700/50 to-purple-600/50 mix-blend-multiply opacity-50"></div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2 opacity-80 hover:opacity-100 transition-opacity cursor-pointer w-fit" onClick={onBack}>
              <ArrowLeft size={16} />
              <span className="text-sm font-medium">Back to Form</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              AdmitGuard Dashboard
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 -mt-16 relative z-20">

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={<Users className="text-indigo-500" size={24} />}
            label="Total Submissions"
            value={total}
            color="indigo"
          />
          <StatCard
            icon={<AlertTriangle className="text-amber-500" size={24} />}
            label="With Exceptions"
            value={withExceptions}
            color="amber"
          />
          <StatCard
            icon={<Activity className="text-emerald-500" size={24} />}
            label="Exception Rate"
            value={`${exceptionRate}%`}
            color="emerald"
          />
        </div>

        {/* Table Container */}
        <div className="bg-white shadow-xl shadow-gray-200/50 rounded-2xl overflow-hidden border border-gray-100">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
            <h2 className="text-lg font-bold text-gray-800">Recent Applications</h2>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-10 text-center text-gray-400">Loading applications...</div>
            ) : applications.length === 0 ? (
              <div className="p-10 text-center text-gray-400">No applications found.</div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Applicant</th>
                    <th className="py-4 px-6 font-semibold">Contact</th>
                    <th className="py-4 px-6 font-semibold text-center">Score</th>
                    <th className="py-4 px-6 font-semibold text-center">Exceptions</th>
                    <th className="py-4 px-6 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {applications.map(app => (
                    <tr key={app._id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-semibold text-gray-900">{app.fullName}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{app.qualification} - {app.graduationYear}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-gray-600">{app.email}</div>
                        <div className="text-xs text-gray-400">{app.phone}</div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center justify-center font-medium
                          bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs" title={`${app.scoreType}`}>
                          {app.scoreValue}{app.scoreType === "Percentage" ? "%" : " CGPA"}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        {app.exceptionCount === 0 ? (
                          <span className="text-gray-300">-</span>
                        ) : (
                          <span className="inline-flex items-center justify-center font-bold
                            bg-amber-100 text-amber-700 h-6 w-6 rounded-md text-xs">
                            {app.exceptionCount}
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <StatusBadge status={app.finalStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  const colorMap = {
    indigo: "bg-indigo-50",
    amber: "bg-amber-50",
    emerald: "bg-emerald-50",
  };

  return (
    <div className="bg-white shadow-lg shadow-gray-200/40 rounded-2xl p-6 border border-gray-100 flex items-center gap-4 transition-transform hover:-translate-y-1 duration-300">
      <div className={`h-14 w-14 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900 leading-none">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  if (status === "Auto-Approved") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold border border-emerald-200">
        <CheckCircle2 size={14} /> Auto-Approved
      </span>
    );
  }
  if (status === "Manual Review") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold border border-blue-200">
        <Clock size={14} /> Manual Review
      </span>
    );
  }
  if (status === "Rejected") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-semibold border border-red-200">
        <XCircle size={14} /> Rejected
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold border border-gray-200">
      {status || "Unknown"}
    </span>
  );
}

export default Dashboard;