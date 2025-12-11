import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "@/context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  roles?: string[]; // optional role-based access
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // 1️⃣ Show a loading spinner while refreshAccessToken is pending
  if (loading) return <div>Loading...</div>;

  // 2️⃣ Not authenticated → redirect to login
  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // 3️⃣ Check roles if provided
  // if (roles && !roles.includes(user.role || "")) {
  //   return <Navigate to="/" replace />; // unauthorized
  // }

  return children;
};

export default ProtectedRoute;
