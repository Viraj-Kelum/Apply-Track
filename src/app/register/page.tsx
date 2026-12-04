"use client"

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { useState, type FormEvent } from "react";


export default function RegisterPage() {

    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isPending, setIsPending] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();


        setError("");
        setIsPending(true);

        try {
            const result = await authClient.signUp.email({
                name, email, password
            })



            if (result.error) {
                setError(result.error.message || "Registration failed.");
                return;
            }

            router.push("/dashboard");
            router.refresh();

        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setIsPending(false);
        }

    }

    const inputClass =
        "w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500";



    return (
        <main className="flex min-h-screen items-center justify-center bg-slate bg-slate-950 px-5 py-10 text-slate-100">
            <div className="w-full max-w-md space-y-8">
                <h1 className="text-3xl font-bold tracking-tight">create your account</h1>
                <p className="mt-2 text-sm text-slate-400">
                    Start managing your job applications with ApplyTrack
                </p>
            </div>

              <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm text-slate-300">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              required
              maxLength={100}
              autoComplete="name"
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm text-slate-300">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              required
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Creating account..." : "Create account"}
          </button>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              Sign in
            </Link>
          </p>
        </form>


        </main>
    )

}