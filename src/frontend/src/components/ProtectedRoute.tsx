import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
  requireAdminOrTeacher?: boolean;
}

export function ProtectedRoute({
  children,
  requireAdmin = false,
  requireAdminOrTeacher = false,
}: ProtectedRouteProps) {
  const { isAuthenticated, isAdmin, isTeacher, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="glass rounded-2xl p-8 text-center shadow-glass">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-primary/30 border-t-primary" />
          <p className="text-foreground/70 font-body">লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" />;
  }

  if (requireAdminOrTeacher && !(isAdmin || isTeacher)) {
    return <Navigate to="/" />;
  }

  return <>{children}</>;
}
