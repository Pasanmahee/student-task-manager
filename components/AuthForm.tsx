"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setError("");
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    if (mode === "register") {
      if (payload.name.trim().length < 2) {
        setError("Name must be at least 2 characters");
        return;
      }
      if (payload.name.trim().length > 60) {
        setError("Name must be 60 characters or fewer");
        return;
      }
    }

    if (!/^\S+@\S+\.\S+$/.test(payload.email.trim())) {
      setError("Enter a valid email address");
      return;
    }

    if (payload.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (mode === "register" && (!/[A-Z]/.test(payload.password) || !/[a-z]/.test(payload.password) || !/[0-9]/.test(payload.password))) {
      setError("Password must include uppercase, lowercase, and number characters");
      return;
    }

    startTransition(async () => {
      if (mode === "register") {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.error ?? "Registration failed");
          return;
        }
      }

      const result = await signIn("credentials", {
        email: payload.email,
        password: payload.password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
        return;
      }

      router.push(searchParams.get("callbackUrl") ?? "/dashboard");
      router.refresh();
    });
  }

  return (
    <form action={handleSubmit} className="card mx-auto w-full max-w-md p-7">
      <h1 className="text-3xl font-black text-white">
        {mode === "login" ? "Welcome back" : "Create account"}
      </h1>
      <p className="mt-2 text-slate-400">
        {mode === "login" ? "Login to manage your study tasks." : "Register as a student and start planning."}
      </p>

      <div className="mt-6 space-y-4">
        {mode === "register" && (
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Name</span>
            <input name="name" className="input" placeholder="Jane Student" minLength={2} maxLength={60} required />
          </label>
        )}
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-300">Email</span>
          <input name="email" type="email" className="input" placeholder="student@example.com" defaultValue={mode === "login" ? "demo@student.local" : ""} maxLength={120} required />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-300">Password</span>
          <input name="password" type="password" className="input" placeholder="Minimum 8 characters" defaultValue={mode === "login" ? "Student@123" : ""} minLength={8} maxLength={72} required />
        </label>
      </div>

      {error && <p className="mt-4 rounded-xl bg-red-500/15 p-3 text-sm text-red-200">{error}</p>}

      <button disabled={isPending} className="btn-primary mt-6 w-full disabled:opacity-60">
        {isPending ? "Please wait..." : mode === "login" ? "Login" : "Register"}
      </button>

      <p className="mt-5 text-center text-sm text-slate-400">
        {mode === "login" ? "No account? " : "Already have an account? "}
        <Link href={mode === "login" ? "/register" : "/login"} className="font-bold text-sky-300">
          {mode === "login" ? "Register" : "Login"}
        </Link>
      </p>
    </form>
  );
}
