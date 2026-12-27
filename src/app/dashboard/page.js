import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Overview from "@/components/Overview";

export const instant = false;

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role === "admin") redirect("/dashboard/admin");
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Welcome, {session.user.name}</h1>
      <Overview role={session.user.role} />
    </>
  );
}
