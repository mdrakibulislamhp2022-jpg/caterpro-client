import Notifier from "@/components/Notifier";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export default async function DashboardLayout({ children }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const links = [["/dashboard", "Overview"]];
  if (session.user.role === "manager") links.push(["/dashboard/manager/packages", "My Packages"], ["/dashboard/manager/bookings", "Requests"], ["/dashboard/manager/events", "Events"], ["/dashboard/manager/payments", "Payments"]);
  if (session.user.role === "customer") links.push(["/dashboard/customer/packages", "Explore Packages"], ["/dashboard/customer/bookings", "My Bookings"], ["/dashboard/customer/payments", "Payments"]);

  if (session.user.role === "admin") links.push(["/dashboard/admin", "Statistics"], ["/dashboard/admin/managers", "Managers"], ["/dashboard/admin/customers", "Customers"], ["/dashboard/admin/bookings", "Bookings"], ["/dashboard/admin/transactions", "Transactions"], ["/dashboard/admin/categories", "Categories"], ["/dashboard/admin/packages", "All Packages"]);

  if (session.user.role !== "admin") links.push([`/dashboard/${session.user.role}/profile`, "Profile"]);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="bg-green-950 p-4 text-white md:w-60">
        <p className="font-bold">{session.user.name}</p>
        <p className="mb-4 text-sm capitalize text-amber-300">{session.user.role}</p>
        <nav className="flex gap-4 md:flex-col">
          {links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">{session.user.role === "customer" && <Notifier />}{children}</main>
    </div>
  );
}

export const instant = false;






