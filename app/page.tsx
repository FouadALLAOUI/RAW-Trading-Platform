import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 px-4 py-16 font-sans">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12">
        <section className="text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-zinc-500">
            Welcome
          </span>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
            Hello Next.js project
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600">
            Explore a modern authentication surface powered by the Shadcn-inspired
            component system. Switch between login and registration flows without
            leaving this polished landing experience.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>Access your workspace in seconds.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" noValidate>
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input id="login-email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input id="login-password" type="password" placeholder="••••••••" required />
                </div>
                <Button className="w-full" type="submit">
                  Sign in
                </Button>
              </form>
            </CardContent>
            <CardFooter className="text-sm text-zinc-500">
              Forgot your password?
              <button type="button" className="ml-1 text-zinc-900 underline">
                Reset it
              </button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Create Account</CardTitle>
              <CardDescription>Get started with a brand new profile.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" noValidate>
                <div className="space-y-2">
                  <Label htmlFor="register-name">Full name</Label>
                  <Input id="register-name" placeholder="Alex Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-email">Email</Label>
                  <Input id="register-email" type="email" placeholder="alex@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="register-password">Password</Label>
                  <Input id="register-password" type="password" placeholder="Create a secure password" required />
                </div>
                <Button className="w-full" type="submit" variant="outline">
                  Register now
                </Button>
              </form>
            </CardContent>
            <CardFooter className="text-sm text-zinc-500">
              Already have an account?
              <button type="button" className="ml-1 text-zinc-900 underline">
                Sign in instead
              </button>
            </CardFooter>
          </Card>
        </section>
      </main>
    </div>
  );
}
