import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      // Upon success, AuthContext captures the session state dynamically
      // alert(20)
      navigate("/collections");
    } catch (err) {
      setError(err.message || "Invalid email or password combination.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container relative flex min-h-[80vh] flex-col items-center justify-center lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        
        {/* Branding & Sub-text Header */}
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Login to your account
          </h1>
          <p className="text-sm text-zinc-500">
            Enter your academic email below to access your collections
          </p>
        </div>

        {/* Dynamic State Feedback */}
        {error && (
          <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-3 text-xs font-medium text-zinc-900 shadow-xs">
            ⚠️ {error}
          </div>
        )}

        {/* Central Core Login Form Grid */}
        <div className="grid gap-6">
          <form onSubmit={handleSignIn}>
            <div className="grid gap-4">
              
              {/* Email Input Node */}
              <div className="grid gap-1.5">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  autoCapitalize="none"
                  autoComplete="email"
                  autoCorrect="off"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="placeholder:text-zinc-400"
                />
              </div>

              {/* Password Input Node */}
              <div className="grid gap-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="placeholder:text-zinc-400"
                />
              </div>

              {/* Action Button Trigger */}
              <Button 
                type="submit"
                disabled={loading}
              >
                {loading ? "Authenticating..." : "Sign In with Email"}
              </Button>

            </div>
          </form>
        </div>

        {/* Terms, Agreements & Routing Footer */}
        <p className="px-8 text-center text-xs leading-normal text-zinc-500">
          By clicking continue, you agree to our{" "}
          <Link to="/register" className="underline underline-offset-4 hover:text-zinc-950 font-medium text-lime-600">
            Create a new workspace account
          </Link>{" "}
          if you haven't registered yet.
        </p>

      </div>
    </div>
  );
}