import bcrypt from "bcryptjs";
import { getDb } from "@/lib/db/client";
import { ADMIN_EMAIL_DEFAULT } from "@/lib/config";

export function verifyAdminCredentials(email: string, password: string) {
  const db = getDb();
  const expectedEmail = process.env.ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT;
  if (email.trim().toLowerCase() !== expectedEmail.toLowerCase()) {
    return false;
  }
  const row = db
    .prepare("SELECT password_hash FROM admins WHERE email = ? LIMIT 1")
    .get(expectedEmail) as { password_hash: string } | undefined;
  if (!row) return false;
  return bcrypt.compareSync(password, row.password_hash);
}
