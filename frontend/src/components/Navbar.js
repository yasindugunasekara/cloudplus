"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LogOut, LayoutDashboard, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { clearAuth, isAuthenticated } from "@/lib/auth";
import { useTheme } from "@/providers/ThemeProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const authed = isAuthenticated();
  const { theme, toggleTheme } = useTheme();

  const isDashboard = pathname?.startsWith("/dashboard");

  function handleLogout() {
    clearAuth();
    window.location.href = "/";
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-shadow duration-300">
              <Activity className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-orange-400/20 animate-pulse-glow" />
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight">
              Cloud<span className="text-orange-500">Pulse</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {!isDashboard && (
              <>
                <a href="#features" className="px-4 py-2 text-sm text-muted hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
                  Features
                </a>
                <a href="#how-it-works" className="px-4 py-2 text-sm text-muted hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
                  How it Works
                </a>
                <a href="#install" className="px-4 py-2 text-sm text-muted hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
                  Install Agent
                </a>
              </>
            )}

            {isDashboard && (
              <>
                <Link href="/dashboard" className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${pathname === "/dashboard" ? "text-orange-500 bg-orange-500/10" : "text-muted hover:text-foreground hover:bg-white/5"}`}>
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              </>
            )}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle — dev style */}
            <button
              onClick={toggleTheme}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-mono text-muted hover:text-foreground hover:border-orange-500/40 transition-all duration-300 cursor-pointer group"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span className="relative w-4 h-4">
                <Sun className={`w-4 h-4 absolute inset-0 text-orange-400 transition-all duration-300 ${theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"}`} />
                <Moon className={`w-4 h-4 absolute inset-0 text-orange-400 transition-all duration-300 ${theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`} />
              </span>
              <span className="hidden sm:inline">{theme === "dark" ? "dark" : "light"}</span>
            </button>

            {authed ? (
              <>
                {!isDashboard && (
                  <Link
                    href="/dashboard"
                    className="px-4 py-2 text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile: theme toggle + menu */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border text-muted hover:text-foreground hover:border-orange-500/40 transition-all duration-300 cursor-pointer"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <span className="relative w-4 h-4 block">
                <Sun className={`w-4 h-4 absolute inset-0 text-orange-400 transition-all duration-300 ${theme === "light" ? "opacity-100 rotate-0 scale-100" : "opacity-0 rotate-90 scale-0"}`} />
                <Moon className={`w-4 h-4 absolute inset-0 text-orange-400 transition-all duration-300 ${theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0"}`} />
              </span>
            </button>
            <button
              className="p-2 text-muted hover:text-foreground transition-colors cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-border/50 animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            {!isDashboard && (
              <>
                <a href="#features" className="block px-4 py-2.5 text-sm text-muted hover:text-foreground rounded-lg hover:bg-white/5 transition-colors">
                  Features
                </a>
                <a href="#how-it-works" className="block px-4 py-2.5 text-sm text-muted hover:text-foreground rounded-lg hover:bg-white/5 transition-colors">
                  How it Works
                </a>
                <a href="#install" className="block px-4 py-2.5 text-sm text-muted hover:text-foreground rounded-lg hover:bg-white/5 transition-colors">
                  Install Agent
                </a>
              </>
            )}
            <div className="border-t border-border/50 pt-2 mt-2">
              {authed ? (
                <>
                  <Link href="/dashboard" className="block px-4 py-2.5 text-sm text-orange-500 rounded-lg hover:bg-orange-500/10 transition-colors">
                    Dashboard
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm text-red-400 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="block px-4 py-2.5 text-sm text-muted hover:text-foreground rounded-lg hover:bg-white/5 transition-colors">
                    Sign In
                  </Link>
                  <Link href="/register" className="block px-4 py-2.5 text-sm font-medium text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl mt-2 py-2.5">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
