"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm border rounded p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">Sign in</h1>

        <button
          onClick={() => signIn("credentials", {
            email: "demo@mail.com",
            name: "Demo User",
            callbackUrl: "/dashboard",
          })}
          className="w-full bg-black text-white py-2 rounded mb-3"
        >
          Continue with Email
        </button>

        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="w-full border py-2 rounded"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}