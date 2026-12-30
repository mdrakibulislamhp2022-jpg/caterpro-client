"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function AdminBookings() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [f, setF] = useState({ name: "", manager: "", date: "", status: "", payment: "" });
  useEffect(() => {
    Promise.all([api("/api/bookings", { secure: true }), api("/api/admin/users?role=manager", { secure: true })])
      .then(([bookings, managers]) => setData({ bookings, managers }))
      .catch((e) => setError(e.message));
  }, []);
  async function act(id, action) {
    if (!confirm("Are you sure?")) return;
    try {
      await api(`/api/admin/bookings/${id}`, { method: "PATCH", body: { action }, secure: true });
      window.location.reload();
    } catch (e) {
      alert(e.message);
    }
  }

  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });
  const select = (key, label, options) => (
    <select className="input" value={f[key]} onChange={set(key)}>
      <option value="">{label}</option>
      {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
    </select>
  );
  const list = data.bookings.filter((b) =>
    b.customerName.toLowerCase().includes(f.name.toLowerCase()) &&
    (!f.manager || b.managerId === f.manager) &&
    (!f.date || new Date(b.eventDate).toLocaleDateString("en-CA") === f.date) &&
    (!f.status || b.status === f.status) &&
    (!f.payment || b.paymentStatus === f.payment));

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">All Bookings ({list.length})</h1>
      <div className="mb-4 grid gap-2 md:grid-cols-5">
        <input className="input" placeholder="Customer name" value={f.name} onChange={set("name")} />
        {select("manager", "All managers", data.managers.map((m) => [m._id, m.name]))}
        <input className="input" type="date" value={f.date} onChange={set("date")} />
        {select("status", "All statuses", ["pending", "confirmed", "preparation", "in_progress", "completed", "rejected", "cancelled"].map((s) => [s, s]))}
        {select("payment", "All payments", [["pending", "pending"], ["paid", "paid"], ["refunded", "refunded"]])}
      </div>
      {!list.length && <p>No bookings found.</p>}
      {list.map((b) => (
        <details key={b._id} className="mb-3 rounded-2xl bg-white p-4 shadow">
          <summary>{b.customerName} | {b.packageName} | {b.status} | {b.paymentStatus}</summary>
          <p>{new Date(b.eventDate).toLocaleString()} | {b.location}</p>
          <p>{b.guests} guests x {b.price} = {b.total} BDT</p>
          <p>Phone: {b.phone} | Note: {b.requirements || "None"}</p>
          <p>Menu: {b.menu.map((m) => m.name).join(", ")}</p>
          {b.issue && <p className="text-red-700">Reported issue: {b.issue}</p>}
          <div className="mt-2 flex gap-3">
            {b.issue && <button className="btn" onClick={() => act(b._id, "resolve")}>Resolve issue</button>}
            {b.paymentStatus === "pending" && b.status !== "cancelled" && <button className="text-red-700" onClick={() => act(b._id, "cancel")}>Cancel as fraudulent</button>}
            {b.paymentStatus === "paid" && <button className="text-red-700" onClick={() => act(b._id, "refund")}>Mark refunded</button>}
          </div>
        </details>
      ))}
    </div>
  );
}

