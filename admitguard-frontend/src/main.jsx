import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { OperatorLayout } from './layouts/OperatorLayout';

// Pages
import ApplicationForm from './pages/student/ApplicationForm';
import Login from './pages/operator/Login';
import Dashboard from './pages/operator/Dashboard';
import CandidateDetail from './pages/operator/CandidateDetail';
import AdminRules from './pages/operator/AdminRules';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Toaster position="top-right" expand={true} richColors />
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<ApplicationForm />} />
        </Route>

        <Route path="/admin" element={<AuthLayout />}>
          <Route index element={<Login />} />
        </Route>

        {/* Admin Console Route */}
        <Route path="/admin/*" element={<OperatorLayout role="admin" />}>
          <Route path="dashboard" element={<Dashboard adminMode />} />
          <Route path="application/:id" element={<CandidateDetail />} />
          <Route path="rules" element={<AdminRules />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Route>

        {/* Operator Dashboard Route */}
        <Route path="/op/*" element={<OperatorLayout role="operator" />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="application/:id" element={<CandidateDetail />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Route>

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);