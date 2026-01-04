import { getServerSession } from "next-auth/next";
import type { Session } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getAuthSession(): Promise<Session | null> {
  return await getServerSession(authOptions as any);
}
