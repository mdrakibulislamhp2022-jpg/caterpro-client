import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function ManagerLayout({ children }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== "manager") redirect("/unauthorized");
  return children;
}

export const instant = false;
