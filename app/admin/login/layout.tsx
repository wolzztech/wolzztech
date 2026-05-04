import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth/session";
import { COOKIE_NAME } from "@/lib/config";

export default async function AdminLoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jar = await cookies();
  const session = await verifySession(jar.get(COOKIE_NAME)?.value);
  if (session) redirect("/admin/dashboard");
  return <>{children}</>;
}
