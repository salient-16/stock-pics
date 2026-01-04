"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-semibold text-white">
          Stock<span className="text-zinc-400">Pics</span>
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm text-zinc-300">
          <Link href="/explore" className="hover:text-white">
            Explore
          </Link>

          {session ? (
            <>
              <Link href="/dashboard/upload" className="hover:text-white">
                Upload
              </Link>

              <button
                onClick={() => signOut()}
                className="px-4 py-1.5 rounded-md bg-white/10 hover:bg-white/20"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              href="/api/auth/signin"
              className="px-4 py-1.5 rounded-md bg-white text-black"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
