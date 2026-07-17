import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Client-side validation: Password Match
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) throw signUpError;

      // If email confirmation is enabled in Supabase, they need to verify
      // Otherwise, it might sign them in immediately. We'll show a friendly feedback screen.
      setSuccess(true);
    } catch (err) {
      setError(err.message || "An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container relative flex min-h-[80vh] flex-col items-center justify-center lg:px-0">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px] text-center">
          <div className="flex justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-100 text-lime-800 font-bold text-xl select-none">
              ✓
            </span>
          </div>
          <div className="flex flex-col space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Check your email
            </h1>
            <p className="text-sm text-zinc-500 leading-relaxed">
              We've sent a verification link to <span className="font-semibold text-zinc-900">{email}</span>. Please verify your email to activate your workspace.
            </p>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link to="/login">Back to Login</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container relative flex min-h-[80vh] flex-col items-center justify-center lg:px-0">
      <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
        
        {/* Branding & Sub-text Header */}
        <div className="flex flex-col space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Create an account
          </h1>
          <p className="text-sm text-zinc-500">
            Enter your details below to set up your Atlas workspace
          </p>
        </div>

        {/* Dynamic State Feedback */}
        {error && (
          <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-3 text-xs font-medium text-zinc-900 shadow-xs">
            ⚠️ {error}
          </div>
        )}

        {/* Central Core Registration Form Grid */}
        <div className="grid gap-6">
          <form onSubmit={handleSignUp}>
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
                />
              </div>

              {/* Password Input Node */}
              <div className="grid gap-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Confirm Password Input Node */}
              <div className="grid gap-1.5">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                />
              </div>

              {/* Action Button Trigger */}
              <Button 
                type="submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Sign Up with Email"}
              </Button>

            </div>
          </form>
        </div>

        {/* Terms, Agreements & Routing Footer */}
        <p className="px-8 text-center text-xs leading-normal text-zinc-500">
          Already have an account?{" "}
          <Link to="/login" className="underline underline-offset-4 hover:text-zinc-950 font-medium text-lime-600">
            Log in to your workspace
          </Link>
        </p>

      </div>
    </div>
  );
}