import { Routes, Route } from "react-router";
import MainLayout from "@/components/layout/MainLayout";
import { ProtectedRoute, PublicRoute } from "@/components/auth/RouteGuards";

import App from "@/App";
import Login from "@/pages/Login"; 
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";

// Dashboard Placeholder for Sprint 1 development
const DashboardPlaceholder = () => (
  <div className="space-y-4">
    <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950">
      Collections Dashboard
    </h1>
    <p className="text-sm text-zinc-500">
      This area is protected! Only verified users can view this page.
    </p>
  </div>
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        
        {/* Public Landing Workspace Route */}
        <Route path="/" element={<App />} />
        
        {/* 1. Public-Only Routes (Guests Only) */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        
        {/* 2. Protected-Only Routes (Authenticated Users Only) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          {/* Future protected views (subjects, components) go here */}
        </Route>
        
        {/* Fallback Catch-All Route */}
        <Route path="*" element={<div className="p-12 text-center text-zinc-500 font-medium">404 - Page Not Found</div>} />
      </Route>
    </Routes>
  );
}