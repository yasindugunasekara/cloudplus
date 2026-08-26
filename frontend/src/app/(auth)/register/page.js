"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Activity, Eye, EyeOff, ArrowRight, Mail, Lock, User } from "lucide-react";
import { Button } from "@/components/ui";
import { registerUser } from "@/lib/api";
import { setUser } from "@/lib/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const data = await registerUser(name, email, password);
      // setTokens is no longer needed since HttpOnly cookies are set automatically
      if (data.user) setUser(data.user);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-mesh bg-grid flex flex-col items-center px-4 py-6 sm:py-12 sm:justify-center overflow-y-auto">
      {/* Background orbs - hidden on small screens to prevent overflow */}
      <div className="hidden sm:block fixed top-20 left-1/3 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="hidden sm:block fixed bottom-20 right-1/3 w-80 h-80 bg-orange-600/5 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: "3s" }} />

      <div className="w-full max-w-md relative z-10 animate-scale-in my-auto sm:my-0">
        {/* Logo */}
        <div className="text-center mb-5 sm:mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group mb-3 sm:mb-6">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
              Cloud<span className="text-orange-500">Pulse</span>
            </span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mt-2 sm:mt-4">Create your account</h1>
          <p className="text-xs sm:text-sm text-muted mt-1">Start monitoring your EC2 instances in minutes</p>
        </div>

        {/* Form Card */}
        <div className="glass rounded-2xl p-5 sm:p-8 glow-orange">
          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
            {error && (
              <div className="px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs sm:text-sm animate-slide-down">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-foreground/80">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 bg-white/5 border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-foreground/80">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 bg-white/5 border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="password" className="block text-xs sm:text-sm font-medium text-foreground/80">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full pl-9 sm:pl-10 pr-12 py-2 sm:py-2.5 bg-white/5 border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 text-muted/50 hover:text-foreground transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="confirmPassword" className="block text-xs sm:text-sm font-medium text-foreground/80">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 bg-white/5 border border-border rounded-xl text-foreground placeholder:text-muted/50 focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-sm"
                />
              </div>
            </div>

            <Button type="submit" loading={loading} className="w-full">
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border/50 text-center">
            <p className="text-xs sm:text-sm text-muted">
              Already have an account?{" "}
              <Link href="/login" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
