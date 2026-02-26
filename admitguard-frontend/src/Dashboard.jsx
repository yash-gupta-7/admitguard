import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/applications")
      .then(res => setApplications(res.data));
  }, []);

  const total = applications.length;
  const withExceptions = applications.filter(a => a.exceptionCount > 0).length;
  const exceptionRate = total > 0
    ? ((withExceptions / total) * 100).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6">
        AdmitGuard Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <StatCard label="Total Submissions" value={total} />
        <StatCard label="With Exceptions" value={withExceptions} />
        <StatCard label="Exception Rate" value={`${exceptionRate}%`} />
      </div>

      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Marks</th>
              <th className="p-4">Exceptions</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app._id} className="border-t">
                <td className="p-4">{app.fullName}</td>
                <td className="p-4">{app.marksPercentage}</td>
                <td className="p-4 text-orange-600">
                  {app.exceptionCount}
                </td>
                <td className="p-4">{app.finalStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white shadow rounded-xl p-6">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default Dashboard;