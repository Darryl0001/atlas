import { Link, useNavigate } from "react-router";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup, // Imported to prevent the context crash!
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/login");
    } catch (error) {
      console.error("Failed to log out:", error.message);
    }
  };

  return (
    <header className=" top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Left Side: Brand Identity */}
        <div className="flex items-center gap-2">
          <Link 
            to={user ? "/dashboard" : "/"} 
            className="group flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-950"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded bg-lime-500 font-black text-xs text-zinc-950 select-none shadow-xs transition-transform group-hover:scale-105">
              ▲
            </span>
            <span className="font-extrabold tracking-tighter">atlas</span>
          </Link>
        </div>

        {/* Right Side: Authentication Node */}
        <div className="flex items-center gap-3">
          {user ? (
            <DropdownMenu>
              {/* 
                Render a standard HTML button directly as the trigger. 
                This avoids 'asChild' prop errors completely.
              */}
              <DropdownMenuTrigger
                className="h-9 w-9 cursor-pointer rounded-full bg-zinc-50 font-bold border border-zinc-200 text-zinc-700 select-none flex items-center justify-center hover:bg-zinc-100 uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-950/20"
              >
                {user.email?.charAt(0) || "U"}
              </DropdownMenuTrigger>
              
              <DropdownMenuContent align="end" className="w-56 mt-1 border border-zinc-200 bg-white shadow-md rounded-md p-1">
                {/* 
                  CRITICAL FIX: Wrap the label inside a DropdownMenuGroup 
                  to resolve the MenuGroupContext missing error.
                */}
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="px-2 py-1.5 text-xs font-medium text-zinc-400 block max-w-full truncate select-none">
                    {user.email}
                  </DropdownMenuLabel>
                </DropdownMenuGroup>
                
                <DropdownMenuSeparator className="-mx-1 my-1 h-px bg-zinc-100" />
                
                <DropdownMenuItem 
                  onClick={handleSignOut}
                  className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm font-medium text-zinc-900 cursor-pointer transition-colors outline-none hover:bg-zinc-50 hover:text-red-600 focus:bg-zinc-50 focus:text-red-600"
                >
                  Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="inline-flex h-9 items-center justify-center rounded-md bg-zinc-950 px-4 text-sm font-medium text-zinc-50 hover:bg-zinc-800 shadow-sm transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

      </div>
    </header>
  );
}