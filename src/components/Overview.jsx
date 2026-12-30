"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Overview({ role }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const get = (path) => api(path, { secure: true });
    Promise.all([get("/api/bookings"), get("/api/payments"), role === "manager" ? get("/api/packages/mine") : []])
      .then(([bookings, payments, packages]) => setData({ bookings, payments, packages }))
      .catch((e) => setError(e.message));
  }, [role]);

  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  const count = (...s) => data.bookings.filter((b) => s.includes(b.status)).length;
  const paid = data.payments.filter((p) => p.status === "paid" && !p.needsRefund);
  const money = `${paid.reduce((t, p) => t + p.amount, 0)} BDT`;
  const common = { "Total bookings": data.bookings.length, Pending: count("pending"), Confirmed: count("confirmed", "preparation", "in_progress"), Completed: count("completed") };
  const cards = role === "manager"
    ? { Packages: data.packages.length, ...common, Revenue: money, "Successful transactions": paid.length, "Awaiting payment": data.bookings.filter((b) => b.status === "completed" && b.paymentStatus === "pending").length }
    : { ...common, "Total paid": money };

  return (
    <div>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(cards).map(([label, value]) => <div key={label} className="rounded-2xl bg-white p-4 shadow"><p>{label}</p><b className="text-2xl">{value}</b></div>)}
      </div>
      <h2 className="mb-2 text-xl font-bold">Recent bookings</h2>
      {!data.bookings.length && <p>No bookings yet. <Link href="/packages" className="text-amber-700">See packages</Link></p>}
      {data.bookings.slice(0, 5).map((b) => (
        <p key={b._id} className="mb-2 rounded-xl bg-white p-3 shadow">{b.packageName} | {new Date(b.eventDate).toLocaleDateString()} | {b.status.replace("_", " ")} | {b.paymentStatus}</p>
      ))}
    </div>
  );
}

