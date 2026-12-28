import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_SECONDS, adminCookieOptions, createSessionToken, isAdminConfigured, isAdminPassword } from "@/lib/auth";

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "Admin login is not set up. Set ADMIN_PASSWORD on the server." }, { status: 503 });
  }
  try {
    const { password } = await req.json();
    if (!isAdminPassword(password)) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }
    const res = NextResponse.json({ success: true });
    res.cookies.set(ADMIN_COOKIE, createSessionToken(), { ...adminCookieOptions, maxAge: SESSION_SECONDS });
    return res;
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
