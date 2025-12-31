"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { registerAction } from "../actions";

const BENEFITS = [
  "No minimum deposit required to start",
  "Instant account verification",
  "Access to 250+ global instruments",
  "$100,000 demo account included",
  "Professional charting tools",
  "24/7 customer support",
];

const STATS = [
  { value: "50K+", label: "Active Traders" },
  { value: "$2.5B+", label: "Daily Volume" },
  { value: "< 45ms", label: "Execution Speed" },
];

export default function RegisterPage() {
  const [state, formAction] = useFormState(registerAction, undefined);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* Left panel - Info */}
      <div className="flex flex-col justify-center space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-blue-500">Get Started</p>
          <h1 className="mt-3 text-4xl font-bold text-zinc-900">
            Join thousands of
            <br />
            <span className="text-zinc-500">professional traders</span>
          </h1>
          <p className="mt-4 text-zinc-600">
            Create your free account and experience institutional-grade trading technology with transparent pricing and
            lightning-fast execution.
          </p>
        </div>

        <div className="rounded-2xl border border-white/70 bg-white/60 p-6 backdrop-blur-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">What you get</p>
          <ul className="space-y-3">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm text-zinc-700">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-600">
                  ✓
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-white/70 bg-white/60 p-4 text-center backdrop-blur-xl">
              <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
              <p className="text-xs text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - Form */}
      <div className="flex items-center justify-center">
        <div className="w-full max-w-md rounded-3xl border border-white/70 bg-white/70 p-8 shadow-2xl backdrop-blur-2xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-zinc-900">Create Account</h2>
            <p className="mt-1 text-sm text-zinc-500">Start trading in under 5 minutes</p>
          </div>

          <form action={formAction} className="space-y-5" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-zinc-700">
                  Full name
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Jordan Steele"
                  required
                  className="h-12 rounded-xl border-zinc-200 bg-white/60 px-4 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="firm" className="text-zinc-700">
                  Firm / Desk
                  <span className="ml-1 text-xs text-zinc-400">(optional)</span>
                </Label>
                <Input
                  id="firm"
                  name="firm"
                  placeholder="RAW Capital"
                  className="h-12 rounded-xl border-zinc-200 bg-white/60 px-4 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
            </div>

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
              <Label htmlFor="password" className="text-zinc-700">
                Password
              </Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Create a secure password"
                required
                className="h-12 rounded-xl border-zinc-200 bg-white/60 px-4 backdrop-blur focus:border-blue-500 focus:ring-blue-500"
              />
              <p className="text-xs text-zinc-400">Minimum 8 characters with numbers and symbols</p>
            </div>

            {state?.error && (
              <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">{state.error}</div>
            )}

            <label className="flex items-start gap-2 text-sm text-zinc-600">
              <input
                type="checkbox"
                name="terms"
                required
                className="mt-0.5 h-4 w-4 rounded border-zinc-300 text-blue-500 focus:ring-blue-500"
              />
              <span>
                I agree to the{" "}
                <a href="#" className="font-medium text-blue-500 hover:text-blue-600">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="font-medium text-blue-500 hover:text-blue-600">
                  Privacy Policy
                </a>
              </span>
            </label>

            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-gradient-to-r from-zinc-900 to-zinc-800 text-sm font-semibold shadow-lg hover:from-zinc-800 hover:to-zinc-700"
            >
              Create Free Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-zinc-900 hover:text-blue-500">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
