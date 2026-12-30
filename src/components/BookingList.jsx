"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import ReviewForm from "@/components/ReviewForm";

const next = { confirmed: "preparation", preparation: "in_progress", in_progress: "completed" };

export default function BookingList({ role, events }) {
  const [items, setItems] = useState(null);
  const load = () => api("/api/bookings", { secure: true }).then(setItems).catch((e) => { setItems([]); toast.error(e.message); });
  useEffect(() => { load(); }, []);

  async function pay(id) {
    const t = toast.loading("Opening payment...");
    try {
      const { url } = await api(`/api/payments/init/${id}`, { method: "POST", secure: true });
      window.location.href = url;
    } catch (error) {
      toast.error(error.message, { id: t });
    }
  }

  async function change(id, status) {
    if (!confirm(`Change status to ${status}?`)) return;
    try {
      await api(`/api/bookings/${id}/status`, { method: "PATCH", body: { status }, secure: true });
      toast.success("Status updated");
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (!items) return <p className="animate-pulse">Loading...</p>;
  const list = events ? items.filter((b) => ["confirmed", "preparation", "in_progress", "completed"].includes(b.status)) : items;
  if (!list.length) return <p>No bookings yet.</p>;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {list.map((b) => (
        <div key={b._id} className="rounded-2xl bg-white p-4 shadow">
          <h3 className="font-bold">{b.packageName}</h3>
          <p>{b.customerName} | {b.eventType}</p>
          <p>{new Date(b.eventDate).toLocaleString()} | {b.location}</p>
          <p>{b.guests} guests x {b.price} = <b>{b.total} BDT</b></p>
          <p className="capitalize text-amber-700">Status: {b.status.replace("_", " ")} | Payment: {b.paymentStatus}</p>
          <details>
            <summary>Details</summary>
            <p>Phone: {b.phone}</p>
            <p>Note: {b.requirements || "None"}</p>
            <p>Menu: {b.menu.map((m) => m.name).join(", ")}</p>
          </details>
          {role === "customer" && b.status === "completed" && <ReviewForm id={b._id} />}
          <div className="mt-3 flex gap-3">
            {role === "customer" && b.status === "completed" && b.paymentStatus !== "paid" && <button className="btn" onClick={() => pay(b._id)}>Pay now</button>}
            {role === "customer" && b.status === "pending" && <button className="text-red-700" onClick={() => change(b._id, "cancelled")}>Cancel booking</button>}
            {role === "manager" && b.status === "pending" && (
              <>
                <button className="btn" onClick={() => change(b._id, "confirmed")}>Accept</button>
                <button className="text-red-700" onClick={() => change(b._id, "rejected")}>Reject</button>
              </>
            )}
            {role === "manager" && next[b.status] && <button className="btn" onClick={() => change(b._id, next[b.status])}>Mark {next[b.status].replace("_", " ")}</button>}
          </div>
        </div>
      ))}
    </div>
  );
}


