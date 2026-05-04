import { SignJWT, jwtVerify } from "jose";
import { COOKIE_NAME, SESSION_MAX_AGE_SEC } from "@/lib/config";

function getSecret() {
  const s = process.env.JWT_SECRET;
  if (s && s.length >= 16) return new TextEncoder().encode(s);
  if (process.env.NODE_ENV !== "production") {
    return new TextEncoder().encode(
      "dev-only-jwt-secret-please-set-JWT_SECRET-in-env",
    );
  }
  throw new Error("JWT_SECRET must be set (min 16 characters)");
}

export type SessionPayload = {
  sub: string;
  role: "admin";
};

export async function signSession(payload: SessionPayload) {
  return new SignJWT({ role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SEC}s`)
    .sign(getSecret());
}

export async function verifySession(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    const sub = typeof payload.sub === "string" ? payload.sub : null;
    if (!sub || payload.role !== "admin") return null;
    return { sub, role: "admin" as const };
  } catch {
    return null;
  }
}

export function sessionCookieOptions() {
  const secure = process.env.NODE_ENV === "production";
  return {
    name: COOKIE_NAME,
    httpOnly: true as const,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  };
}
