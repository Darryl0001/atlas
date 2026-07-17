import { Outlet } from "react-router";
import Header from "./Header";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 antialiased w-full min-w-0">
      {/* Structural Core Header */}
      <Header />
      
      {/* Primary Dynamic Content Frame */}
      {/* Added min-w-0 to safely contain layout expansion from child nodes */}
      <main className="flex-1 w-full min-w-0 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}