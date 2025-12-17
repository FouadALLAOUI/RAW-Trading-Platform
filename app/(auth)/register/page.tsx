"use client";

import { useFormState } from "react-dom";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { registerAction } from "../actions";

export default function RegisterPage() {
  const [state, formAction] = useFormState(registerAction, undefined);

  return (
    <Card className="bg-white/95 text-zinc-900">
      <CardHeader>
        <CardTitle>Join RAW Trading Platform</CardTitle>
        <CardDescription>Create your account and start trading with confidence on a professional-grade platform.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="Jordan Steele" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="jordan@fund.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="Create a secure password" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="firm">Firm / Desk name</Label>
            <Input id="firm" name="firm" placeholder="RAW Capital" />
          </div>
          {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
          <Button type="submit" className="w-full" variant="outline">
            Create Account
          </Button>
        </form>
      </CardContent>
      <CardFooter className="text-sm text-zinc-500">
        Already onboarded?
        <Link href="/login" className="ml-1 text-zinc-900 underline">
          Sign in
        </Link>
      </CardFooter>
    </Card>
  );
}
