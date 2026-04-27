"use client";

import Link from "next/link";
import { useActionState, useState, useMemo } from "react";
import { signup } from "@/app/actions/auth";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(signup, undefined);
  const [showPw, setShowPw] = useState(false);
  const [password, setPassword] = useState("");

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    return score;
  }, [password]);

  const strengthLabel = ["Weak", "Fair", "Good", "Strong"][strength - 1] || "";
  const strengthColor = ["bg-red-400", "bg-yellow-400", "bg-blue-400", "bg-green-500"][strength - 1] || "bg-gray-200";

  return (
    <div className="flex-grow flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-[400px] bg-white border border-gray-200 rounded-2xl p-10 text-center">
        <div className="text-3xl mb-2" style={{ fontFamily: "var(--font-logo)" }}>
          Craftly
        </div>
        <p className="text-sm text-gray-500 mb-8">
          Join the developer internet from Bangladesh.
        </p>

        {state?.message && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-6">
            {state.message}
          </div>
        )}

        <form action={action}>
          <div className="text-left mb-5">
            <label htmlFor="name" className="block text-xs font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black"
            />
            {state?.errors?.name && (
              <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
            )}
          </div>

          <div className="text-left mb-5">
            <label htmlFor="email" className="block text-xs font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black"
            />
            {state?.errors?.email && (
              <p className="text-red-500 text-xs mt-1">{state.errors.email[0]}</p>
            )}
          </div>

          <div className="text-left mb-5">
            <label htmlFor="password" className="block text-xs font-semibold mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-gray-400 text-sm"
              >
                <i className={`fa-regular ${showPw ? "fa-eye-slash" : "fa-eye"}`} />
              </button>
            </div>
            {password && (
              <div className="mt-2">
                <div className="flex gap-1 mb-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${i <= strength ? strengthColor : "bg-gray-200"}`}
                    />
                  ))}
                </div>
                <p className="text-xs text-gray-500">{strengthLabel}</p>
              </div>
            )}
            {state?.errors?.password && (
              <div className="mt-1">
                {state.errors.password.map((error) => (
                  <p key={error} className="text-red-500 text-xs">
                    {error}
                  </p>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="btn btn-dark w-full py-3 disabled:opacity-50"
          >
            {pending ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-grow h-px bg-gray-100" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="flex-grow h-px bg-gray-100" />
        </div>

        <button className="btn btn-outline w-full">
          <i className="fa-brands fa-google" /> Continue with Google
        </button>

        <div className="mt-6 text-sm text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-black font-bold no-underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
