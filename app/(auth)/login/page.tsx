"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { loginAction } from "../actions";

const FEATURES = [
  {
    icon: "🔐",
    title: "Bank-Grade Security",
    description: "256-bit encryption protects your data and transactions",
  },
  {
    icon: "⚡",
    title: "Instant Access",
    description: "Resume trading exactly where you left off",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
    description: "Expert assistance whenever you need it",
  },
];

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, undefined);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Left panel - Info */}
      <div className="flex flex-col justify-center space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Welcome Back</p>
          <h1 className="mt-3 text-4xl font-bold text-zinc-900">
            Sign in to your
            <br />
            <span className="text-zinc-500">trading account</span>
          </h1>
          <p className="mt-4 text-zinc-600">
            Access your portfolio, execute trades, and monitor markets in real-time from your professional dashboard.
          </p>
        </div>

        <div className="space-y-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 rounded-2xl border border-white/70 bg-white/60 p-4 backdrop-blur-xl"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-xl">
                {feature.icon}
              </div>
              <div>
                <p className="font-semibold text-zinc-900">{feature.title}</p>
                <p className="text-sm text-zinc-500">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            ✓
          </span>
          <span>Trusted by 50,000+ traders worldwide</span>
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-white/70 bg-white/70 p-8 shadow-2xl backdrop-blur-2xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-zinc-900">Sign In</h2>
            <p className="mt-1 text-sm text-zinc-500">Enter your credentials to continue</p>
          </div>

          <form action={formAction} className="space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-700">
                Email address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
                className="h-12 rounded-xl border-zinc-200 bg-white/60 px-4 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-zinc-700">
                  Password
                </Label>
                <a href="#" className="text-xs font-medium text-blue-500 hover:text-blue-600">
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                required
                className="h-12 rounded-xl border-zinc-200 bg-white/60 px-4 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            {state?.error && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{state.error}</div>
            )}

            <label className="flex items-center gap-2 text-sm text-zinc-600">
              <input
                type="checkbox"
                name="remember"
                className="h-4 w-4 rounded border-zinc-300 text-blue-500 focus:ring-blue-500"
              />
              Keep me signed in for 30 days
            </label>

            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-800 text-sm font-semibold shadow-lg hover:from-zinc-800 hover:to-zinc-700"
            >
              Sign In to Dashboard
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-semibold text-zinc-900 hover:text-blue-500">
              Create one
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
