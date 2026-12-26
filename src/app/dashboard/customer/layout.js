import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function CustomerLayout({ children }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user.role !== "customer") redirect("/unauthorized");
  return children;
}
