"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { login } from "@/app/actions/auth";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function LoginFormInner() {
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered");
  const [state, action, pending] = useActionState(login, undefined);
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="flex-grow flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-[400px] bg-white border border-gray-200 rounded-2xl p-10 text-center">
        <div
          className="text-3xl mb-2"
          style={{ fontFamily: "var(--font-logo)" }}
        >
          Craftly
        </div>
        <p className="text-sm text-gray-500 mb-8">
          Welcome back to the developer internet.
        </p>

        {registered && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg p-3 mb-6">
            Account created successfully! Please login.
          </div>
        )}

        {state?.message && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3 mb-6">
            {state.message}
          </div>
        )}

        <form action={action}>
          <div className="text-left mb-5">
            <label
              htmlFor="email"
              className="block text-xs font-semibold mb-2"
            >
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
              <p className="text-red-500 text-xs mt-1">
                {state.errors.email[0]}
              </p>
            )}
          </div>

          <div className="text-left mb-3">
            <label
              htmlFor="password"
              className="block text-xs font-semibold mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                id="password"
                name="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-black pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-gray-400 text-sm"
              >
                <i
                  className={`fa-regular ${showPw ? "fa-eye-slash" : "fa-eye"}`}
                />
              </button>
            </div>
            {state?.errors?.password && (
              <p className="text-red-500 text-xs mt-1">
                {state.errors.password[0]}
              </p>
            )}
          </div>

          <div className="text-right mb-5">
            <Link href="#" className="text-xs text-gray-500 no-underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="btn btn-dark w-full py-3 disabled:opacity-50"
          >
            {pending ? "Logging in..." : "Login"}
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
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-black font-bold no-underline">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-grow flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <LoginFormInner />
    </Suspense>
  );
}
