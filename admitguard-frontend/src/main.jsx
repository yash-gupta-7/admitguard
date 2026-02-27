import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { OperatorLayout } from './layouts/OperatorLayout';

// Pages
import ApplicationForm from './pages/student/ApplicationForm';
import Login from './pages/operator/Login';
import Dashboard from './pages/operator/Dashboard';
import CandidateDetail from './pages/operator/CandidateDetail';

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<ApplicationForm />} />
        </Route>

        <Route path="/admin" element={<AuthLayout />}>
          <Route index element={<Login />} />
        </Route>

        <Route path="/admin/*" element={<OperatorLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="application/:id" element={<CandidateDetail />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);