"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { FileText, Lock, LogIn, Mail } from "lucide-react";

import Button from "@/components/common/Button";

export default function LoginForm() {
  const router = useRouter();

  const [password, setPassword] = useState("");

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (result.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(result.message);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  return (
    <div className="w-full max-w-md">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-yellow-400/20 blur-3xl" />

        <div className="relative">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-950 text-white shadow-lg ring-1 ring-white/40">
            <FileText size={28} />
          </div>

          <h1 className="mt-6 text-center text-3xl font-black text-white">
            Admin Panel
          </h1>

          <p className="mt-2 text-center text-sm text-emerald-100/80">
            Sign in to manage the website.
          </p>

          {error && (
            <div className="mt-6 rounded-xl border border-red-400/30 bg-red-500/15 px-4 py-3 text-sm font-medium text-red-100">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-emerald-50"
              >
                Email
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  autoComplete="username"
                  placeholder="Enter admin email"
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-12 pr-4 font-medium text-white outline-none transition placeholder:text-emerald-100/50 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-emerald-50"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-emerald-200/70"
                />

                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  className="w-full rounded-xl border border-white/20 bg-white/10 py-3.5 pl-12 pr-4 font-medium text-white outline-none transition placeholder:text-emerald-100/50 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              variant="primary"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <LogIn size={18} />
                  Sign In
                </span>
              )}
            </Button>
          </form>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-emerald-100/60">
        Restricted area. Authorized personnel only.
      </p>
    </div>
  );
}
