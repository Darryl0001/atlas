import { Navigate, Outlet } from "react-router";
import { useAuth } from "@/context/AuthContext";

/**
 * ProtectedRoute: Restricts access to authenticated users only.
 * If unauthorized, redirects to /login.
 */
export function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Show a lightweight loading frame while Supabase checks the session status
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
        <p className="text-xs font-medium text-zinc-500">Checking credentials...</p>
      </div>
    );
  }

  // If no user session is active, redirect back to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, render the child routes natively
  return <Outlet />;
}

/**
 * PublicRoute: Prevents logged-in users from seeing Auth screens (Login/Register).
 * If already authorized, redirects them to /dashboard.
 */
export function PublicRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
        <p className="text-xs font-medium text-zinc-500">Loading workspace...</p>
      </div>
    );
  }

  // If already logged in, skip the auth pages and land on the dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}