"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, ChefHat } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const links = [["/", "Home"], ["/packages", "Catering Services"], ["/about", "About Us"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  const user = session?.user;

  async function logout() {
    await authClient.signOut();
    router.push("/");
  }

  const account = isPending ? null : user ? (
    <details className="relative">
      <summary className="list-none cursor-pointer">
        {user.image ? (
          <img src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-700 text-white">{user.name[0]}</span>
        )}
      </summary>
      <div className="absolute left-0 md:left-auto md:right-0 mt-2 w-40 rounded-xl bg-white p-3 shadow-lg flex flex-col gap-2">
        <Link href="/dashboard">Dashboard</Link>
        <button onClick={logout} className="text-left text-red-700">Logout</button>
      </div>
    </details>
  ) : (
    <div className="flex items-center gap-4">
      <Link href="/login">Login</Link>
      <Link href="/register" className="btn">Register</Link>
    </div>
  );

  return (
    <nav className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between p-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-green-900">
          <ChefHat /> CaterPro
        </Link>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-amber-700">{label}</Link>
          ))}
          {account}
        </div>
      </div>
    </nav>
  );
}
