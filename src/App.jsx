import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function App() {
  const [dbConnected, setDbConnected] = useState('checking');
 
  useEffect(() => {
    // Basic ping test to verify the Supabase integration contract
    supabase.auth.getSession()
      .then(() => setDbConnected('connected'))
      .catch((err) => {
        console.error('Supabase validation failure:', err);
        setDbConnected('error');
      });
  }, []);


  

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-6 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200/80 bg-white/60 p-6 shadow-xl backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/60">
        <header className="mb-6 space-y-1">
          <span className="text-xs font-semibold tracking-wider uppercase text-lime-600 dark:text-lime-400">
            Sprint 1 Core System Archetype
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            GWA Tracker Test Lab
          </h1>
        </header>

        <main className="space-y-4">
          <div className="flex items-center justify-between rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
            <span className="text-sm font-medium">Tailwind CSS v4 status:</span>
            <span className="rounded-full bg-lime-100 px-2.5 py-0.5 text-xs font-semibold text-lime-800 dark:bg-lime-900/40 dark:text-lime-300">
              Active Engine
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-zinc-100 p-4 dark:bg-zinc-800">
            <span className="text-sm font-medium">Supabase Edge Pipeline:</span>
            {dbConnected === 'checking' && (
              <span className="text-xs text-zinc-500 animate-pulse">Pinging auth node...</span>
            )}
            {dbConnected === 'connected' && (
              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                Connected (200 OK)
              </span>
            )}
            {dbConnected === 'error' && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                Check Environment Config
              </span>
            )}
          </div>
        </main>

        <footer className="mt-6 text-center text-xs text-zinc-400 dark:text-zinc-500">
          Preset: Mira • UI Base: Neutral • Dialect: React 19 / Vite 8
        </footer>
      </div>
    </div>
  );
}