import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "@/context/AuthContext";

interface PublicRouteProps {
  children: ReactNode;
  restricted?: boolean; // if true, logged-in users cannot access
}

const PublicRoute = ({ children, restricted = false }: PublicRouteProps) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait until auth check completes
  if (loading) return <div>Loading...</div>;

  // If the route is restricted and user is logged in, redirect
  if (restricted && user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
};

export default PublicRoute;
