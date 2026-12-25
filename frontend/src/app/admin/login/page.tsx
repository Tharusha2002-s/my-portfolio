"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdminAuth } from "../AdminAuthContext";
import { LogoIcon } from "@/components/ui/Logo";

export default function AdminLoginPage() {
  const { login } = useAdminAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError("Please enter both username/email and password.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await login(identifier, password);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to authenticate.");
      } else {
        setError("Invalid credentials. Please verify your credentials and try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas p-4 sm:p-6 ">
      {/* Background subtle dots */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      {/* Login Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-line bg-surface p-7 sm:p-10 shadow-xl backdrop-blur-sm">
        {/* Header with Tharusha's Logo */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex items-center justify-center">
            <LogoIcon size="lg" />
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Tharusha Sangeeth
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink">
            Admin Control Center
          </h1>
          <p className="mt-2 text-xs text-muted">
            Secure database authentication for portfolio management
          </p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="mb-6 rounded-xl border border-danger/35 bg-danger-soft p-3 text-xs text-danger font-mono flex items-start gap-2">
            <span className="text-base leading-none">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted">
              Email or Username
            </label>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter username or email"
              required
              className="w-full rounded-xl border border-line bg-raised px-4 py-3 font-mono text-sm text-ink placeholder-muted focus:border-ink focus:bg-surface focus:outline-none transition-all"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="font-mono text-xs uppercase tracking-wider text-muted">
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="font-mono text-[11px] text-ink font-semibold hover:underline"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border border-line bg-raised px-4 py-3 font-mono text-sm text-ink placeholder-muted focus:border-ink focus:bg-surface focus:outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-ink py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-canvas transition-all hover:bg-ink/85 hover:shadow-md disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? "Authenticating..." : "Access Admin Console →"}
          </button>
        </form>

        {/* Footer Navigation */}
        <div className="mt-8 text-center border-t border-line pt-6">
          <Link
            href="/"
            className="font-mono text-xs text-muted hover:text-ink transition-colors"
          >
            ← Back to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}
