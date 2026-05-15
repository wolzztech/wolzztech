import { NextResponse } from "next/server";
import { getDb, insertContact } from "@/lib/db/client";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    getDb();
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }

  let body: { name?: string; email?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 200) {
    return NextResponse.json({ ok: false, error: "Invalid name" }, { status: 400 });
  }
  if (!email || email.length > 320 || !email.includes("@")) {
    return NextResponse.json({ ok: false, error: "Invalid email" }, { status: 400 });
  }
  if (!message || message.length > 8000) {
    return NextResponse.json({ ok: false, error: "Invalid message" }, { status: 400 });
  }

  try {
    insertContact({ name, email, message });
  } catch {
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
