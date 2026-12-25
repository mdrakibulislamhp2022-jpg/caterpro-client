import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export default async function Dashboard() {
  const session = await auth.api.getSession({ headers: await headers() });
  return <h1 className="text-2xl font-bold">Welcome, {session?.user.name}</h1>;
}
