import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext"; // CRITICAL IMPORT
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Departments from "./pages/Departments";
import DepartmentDetail from "./pages/DepartmentDetail";
import Feedback from "./pages/Feedback";
import GeneralFeedback from "./pages/GeneralFeedback";

// Admin imports
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import DepartmentManager from "./pages/admin/DepartmentManager";
import FeedbackManager from "./pages/admin/FeedbackManager";
import Settings from "./pages/admin/Settings";

// Feedback Analytics imports
import AnalyticsLayout from "./pages/feedback-analytics/AnalyticsLayout";
import Overview from "./pages/feedback-analytics/Overview";
import DepartmentRankings from "./pages/feedback-analytics/DepartmentRankings";
import DepartmentDetailAnalytics from "./pages/feedback-analytics/DepartmentDetailAnalytics";
import ReportGenerator from "./pages/feedback-analytics/ReportGenerator";
import Inbox from "./pages/feedback-analytics/Inbox";
import Insights from "./pages/feedback-analytics/Insights";

// Protected route component
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("adminAuthenticated") === "true";
  return isAuthenticated ? children : <Navigate to="/admin" />;
};

// Feedback Analyst route (checks role)
const FeedbackAnalystRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("adminAuthenticated") === "true";
  const user = JSON.parse(localStorage.getItem("adminUser") || "{}");
  const isAnalyst =
    user.role === "feedback_analyst" || user.role === "superadmin";

  return isAuthenticated && isAnalyst ? children : <Navigate to="/admin" />;
};

function App() {
  return (
    <LanguageProvider>
      {" "}
      {/* 1. WRAP THE ENTIRE APP HERE and how we use it bro */}
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route path="/feedback" element={<GeneralFeedback />} />
          <Route
            path="/departments"
            element={
              <Layout>
                <Departments />
              </Layout>
            }
          />
          <Route
            path="/department/:id"
            element={
              <Layout>
                <DepartmentDetail />
              </Layout>
            }
          />
          <Route
            path="/feedback/:deptId"
            element={
              <Layout>
                <Feedback />
              </Layout>
            }
          />

          {/* Admin routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="departments" element={<DepartmentManager />} />
            <Route path="feedback" element={<FeedbackManager />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Feedback Analytics routes */}
          <Route
            path="/feedback-analytics"
            element={
              <FeedbackAnalystRoute>
                <AnalyticsLayout />
              </FeedbackAnalystRoute>
            }
          >
            <Route index element={<Overview />} />
            <Route path="rankings" element={<DepartmentRankings />} />
            <Route
              path="department/:id"
              element={<DepartmentDetailAnalytics />}
            />
            <Route path="reports" element={<ReportGenerator />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="insights" element={<Insights />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
