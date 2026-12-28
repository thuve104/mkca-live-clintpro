import { createHash, createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const ADMIN_COOKIE = "admin_token";
export const SESSION_SECONDS = 24 * 60 * 60;

export const adminCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

let cachedKey: { password: string; key: Buffer } | undefined;

/** Signing key derived from ADMIN_PASSWORD, so changing the password signs everyone out. */
function sessionKey(): Buffer | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  if (cachedKey?.password !== password) {
    cachedKey = { password, key: scryptSync(password, "mkca-admin-session", 32) };
  }
  return cachedKey.key;
}

function sameText(a: string, b: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

/** Without ADMIN_PASSWORD nobody can sign in. */
export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function isAdminPassword(input: unknown): boolean {
  const password = process.env.ADMIN_PASSWORD;
  return Boolean(password) && typeof input === "string" && sameText(input, password!);
}

function sign(expires: string, key: Buffer): string {
  return createHmac("sha256", key).update(expires).digest("hex");
}

/** Token format: "<expiry in ms>.<signature>". */
export function createSessionToken(): string {
  const key = sessionKey();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  return `${expires}.${sign(expires, key)}`;
}

export function isAdmin(req: NextRequest): boolean {
  const key = sessionKey();
  const [expires, signature, ...rest] = req.cookies.get(ADMIN_COOKIE)?.value.split(".") ?? [];
  if (!key || !expires || !signature || rest.length > 0) return false;
  return sameText(signature, sign(expires, key)) && Number(expires) > Date.now();
}

/** Call first in every admin-only route handler: `const denied = requireAdmin(req); if (denied) return denied;` */
export function requireAdmin(req: NextRequest): NextResponse | null {
  return isAdmin(req) ? null : NextResponse.json({ error: "Please sign in as admin" }, { status: 401 });
}
