import { NextResponse } from "next/server";
import { verifyAdminCredentials } from "@/lib/auth/login";
import { sessionCookieOptions, signSession } from "@/lib/auth/session";
import { ADMIN_EMAIL_DEFAULT } from "@/lib/config";
import { getDb } from "@/lib/db/client";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    getDb();
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Database error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }

  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  const ok = verifyAdminCredentials(email, password);
  if (!ok) {
    return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
  }

  const sub = (process.env.ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT).toLowerCase();
  const token = await signSession({ sub, role: "admin" });
  const opts = sessionCookieOptions();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(opts.name, token, {
    httpOnly: opts.httpOnly,
    sameSite: opts.sameSite,
    secure: opts.secure,
    path: opts.path,
    maxAge: opts.maxAge,
  });
  return res;
}
