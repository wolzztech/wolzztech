import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth/session";
import { COOKIE_NAME } from "@/lib/config";
import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jar = await cookies();
  const session = await verifySession(jar.get(COOKIE_NAME)?.value);
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[#030508] text-white">
      <header className="border-b border-white/10 bg-black/40 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#2F6BFF]">
              Wolzz
            </p>
            <p className="text-sm font-semibold">Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/50 hidden sm:inline">
              {session.sub}
            </span>
            <Link
              href="/"
              className="text-xs px-3 py-2 rounded-lg border border-white/15 hover:border-[#2F6BFF]/60 transition-colors"
            >
              View site
            </Link>
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-5 py-10">{children}</main>
    </div>
  );
}
