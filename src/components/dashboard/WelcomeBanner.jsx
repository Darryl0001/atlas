import React from "react";
import { useAuth } from "@/context/AuthContext";

export default function WelcomeBanner() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const userIdentifier = user?.email?.split("@")[0] || "there";

  return (
    <div className="w-full bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.01)] min-w-0">
      <div className="text-left space-y-1 min-w-0">
        
        {/* 1. Greet Title Row */}
        {/* Changed inline-flex to a wrapping flex with tracking breaks to prevent layout breaks on small phones */}
        <h1 className="text-base font-bold tracking-tight text-zinc-950 capitalize flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0 break-words">
          <span>{getGreeting()},</span> 
          <span className="text-zinc-800 truncate max-w-full">{userIdentifier}</span>
          <span className="inline-block select-none text-sm origin-bottom animate-bounce [animation-duration:2s] shrink-0">👋</span>
        </h1>
        
        {/* 2. Subtext Descriptive Row */}
        <p className="text-zinc-500 text-xs sm:text-sm leading-normal font-medium max-w-2xl break-words">
          Track your academic performance and GWA cleanly. All your tracking spaces, all in one place.
        </p>

      </div>
    </div>
  );
}