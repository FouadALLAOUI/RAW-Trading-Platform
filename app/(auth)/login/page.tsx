"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { loginAction } from "../actions";

const initialState = { error: "" };

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, undefined);

  return (
    <Card className="bg-white/95 text-zinc-900">
      <CardHeader>
        <CardTitle>Welcome back to RAW</CardTitle>
        <CardDescription>Access your trading dashboard and manage your investments securely.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="manager@rawdesk.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="••••••••" required />
          </div>
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="flex items-center gap-2 text-sm text-zinc-600">
              <input type="checkbox" name="remember" className="rounded border-zinc-300" /> Keep me signed in
            </label>
            <Link href="/register" className="text-sm font-medium text-zinc-900 underline">
              Need an account? Register
            </Link>
          </div>
          <Button type="submit" className="w-full">
            Enter Dashboard
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
