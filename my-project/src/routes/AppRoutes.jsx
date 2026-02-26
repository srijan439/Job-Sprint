import { Routes, Route } from "react-router-dom";
import Home from "../pages/public/Home";
import Jobs from "../pages/public/Jobs";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import EmployerDashboard from "../pages/dashboard/EmployerDashboard";
import CandidateDashboard from "../pages/dashboard/CandidateDashboard";
import PostJob from "../pages/dashboard/PostJob";
import Settings from "../pages/dashboard/Settings";
import AuthRoute from "../components/auth/AuthRoute";
import ProtectedRoute from "../components/auth/ProtectedRoute";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route
        path="/login"
        element={
          <AuthRoute>
            <Login />
          </AuthRoute>
        }
      />
      <Route
        path="/register"
        element={
          <AuthRoute>
            <Register />
          </AuthRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute allowedRoles={['employer']}>
            <EmployerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/candidate-dashboard"
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/post-job"
        element={
          <ProtectedRoute allowedRoles={['employer']}>
            <PostJob />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute allowedRoles={['employer', 'candidate']}>
            <Settings />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
