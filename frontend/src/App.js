import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AuthProvider from "./contexts/AuthContext";

// Auth components
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

// Route protectors
import ProtectedRoute from "./components/common/ProtectedRoute";
import AdminRoute from "./components/common/AdminRoute";

// User components
import Profile from "./components/user/Profile";

// Job components
import JobListing from "./components/jobs/JobListing";
import JobDetail from "./components/jobs/JobDetail";
import JobForm from "./components/jobs/JobForm";

// CV components
import CVUpload from "./components/cv/CVUpload";
import JobRecommendations from "./components/cv/JobRecommendations";
import CVJobMatcher from "./components/cv/CVJobMatcher";

// Admin components
import Dashboard from "./components/admin/Dashboard";
import EmployeeRecommendations from "./components/admin/EmployeeRecommendations";

// Layout & other components
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

// Import CSS
import "./index.css";
import Home from "./components/Home";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 dark:bg-[#070910] dark:text-slate-100 transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Home />} />

              {/* Jobs routes - accessible to all */}
              <Route path="/jobs" element={<JobListing />} />
              <Route path="/jobs/:id" element={<JobDetail />} />

              {/* CV Job Matcher - public tool */}
              <Route path="/cv-job-matcher" element={<CVJobMatcher />} />

              {/* Protected user routes */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile/cv"
                element={
                  <ProtectedRoute>
                    <CVUpload />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/recommendations"
                element={
                  <ProtectedRoute>
                    <JobRecommendations />
                  </ProtectedRoute>
                }
              />

              {/* Protected admin routes */}
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <Dashboard />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/dashboard"
                element={
                  <AdminRoute>
                    <Dashboard />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/jobs/create"
                element={
                  <AdminRoute>
                    <JobForm />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/jobs/edit/:id"
                element={
                  <AdminRoute>
                    <JobForm />
                  </AdminRoute>
                }
              />

              <Route
                path="/admin/employee-recommendations"
                element={
                  <AdminRoute>
                    <EmployeeRecommendations />
                  </AdminRoute>
                }
              />

              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
