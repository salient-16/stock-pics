
// ...existing code...
import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";

// ...existing code...
export async function auth() {
  return getServerSession();
}

// ...existing code...
export function getSessionUserId(session: Session | null): string | null {
  return session?.user?.id ?? null;
}