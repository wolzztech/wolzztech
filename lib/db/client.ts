import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import Database from "better-sqlite3";
import { ADMIN_EMAIL_DEFAULT } from "@/lib/config";

const DB_DIR =
  process.env.DATABASE_DIR ??
  (process.env.VERCEL ? path.join("/tmp", "wolzz") : path.join(process.cwd(), "data"));
const DB_PATH = path.join(DB_DIR, "app.db");

let instance: Database.Database | null = null;

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

function seedAdmin(db: Database.Database) {
  const email = process.env.ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT;
  const plain = process.env.ADMIN_PASSWORD;
  if (!plain) return;
  const row = db.prepare("SELECT id, password_hash FROM admins WHERE email = ?").get(
    email,
  ) as { id: number; password_hash: string } | undefined;
  const password_hash = bcrypt.hashSync(plain, 12);
  if (!row) {
    db.prepare("INSERT INTO admins (email, password_hash) VALUES (?, ?)").run(
      email,
      password_hash,
    );
    return;
  }
  if (!bcrypt.compareSync(plain, row.password_hash)) {
    db.prepare("UPDATE admins SET password_hash = ? WHERE email = ?").run(
      password_hash,
      email,
    );
  }
}

export function getDb() {
  if (instance) return instance;
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  migrate(db);
  seedAdmin(db);
  instance = db;
  return db;
}

export type ContactRow = {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export function listContacts(limit = 200): ContactRow[] {
  const db = getDb();
  return db
    .prepare(
      "SELECT id, name, email, message, created_at FROM contacts ORDER BY id DESC LIMIT ?",
    )
    .all(limit) as ContactRow[];
}

export function insertContact(input: {
  name: string;
  email: string;
  message: string;
}) {
  const db = getDb();
  const info = db
    .prepare(
      "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    )
    .run(input.name, input.email, input.message);
  return { id: Number(info.lastInsertRowid) };
}
