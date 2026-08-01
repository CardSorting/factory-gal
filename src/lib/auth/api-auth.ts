import { NextResponse } from "next/server";
import type { SessionUser } from "../types";
import { ensureUserCredits } from "../credits";

/**
 * Headless API request context provider.
 * Eliminates session cookies and account logins, resolving an open headless
 * caller identity (using `x-client-id` header or falling back to `"headless"`).
 */

export type AuthOutcome =
  | { ok: true; user: SessionUser }
  | { ok: false; response: NextResponse };

export async function requireApiUser(req?: Request): Promise<AuthOutcome> {
  const clientId = req?.headers?.get?.("x-client-id") || req?.headers?.get?.("x-api-key") || "headless";
  const user: SessionUser = {
    uid: clientId,
    email: `${clientId}@api.local`,
    name: `Headless Client (${clientId})`,
    picture: null,
  };

  ensureUserCredits(user.uid);

  return { ok: true, user };
}

