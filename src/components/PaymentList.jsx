"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function PaymentList({ role }) {
  const [data, setData] = useState(null);
  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get("payment");
    if (result === "success") toast.success("Payment successful", { id: "pay" });
    if (result === "failed") toast.error("Payment was not completed", { id: "pay" });
    Promise.all([api("/api/payments", { secure: true }), api("/api/bookings", { secure: true })])
      .then(([payments, bookings]) => setData({ payments, bookings }))
      .catch((e) => { setData({ payments: [], bookings: [] }); toast.error(e.message); });
  }, []);

  if (!data) return <p className="animate-pulse">Loading...</p>;
  const paid = data.payments.filter((p) => p.status === "paid" && !p.needsRefund);
  const due = data.bookings.filter((b) => b.status === "completed" && b.paymentStatus === "pending");
  const sum = (list, key) => list.reduce((total, x) => total + x[key], 0);
  const cards = [[role === "manager" ? "Revenue received" : "Total paid", `${sum(paid, "amount")} BDT`], ["Successful transactions", paid.length], ["Awaiting payment", `${sum(due, "total")} BDT`]];

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Payments</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {cards.map(([label, value]) => <div key={label} className="rounded-2xl bg-white p-4 shadow"><p>{label}</p><b className="text-2xl">{value}</b></div>)}
      </div>
      {due.map((b) => <p key={b._id} className="text-amber-700">Awaiting payment: {b.customerName}, {b.packageName}, {b.total} BDT</p>)}
      {!data.payments.length ? <p className="mt-4">No transactions yet.</p> : (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow">
          <table className="w-full min-w-[600px] text-left">
            <thead><tr>{["Customer", "Package", "Amount", "Method", "Status", "Details"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
            <tbody>
              {data.payments.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="p-3">{p.customerName}</td>
                  <td className="p-3">{p.packageName}</td>
                  <td className="p-3">{p.amount}</td>
                  <td className="p-3">{p.method || "-"}</td>
                  <td className="p-3 capitalize">{p.needsRefund ? "Refund needed" : p.status}</td>
                  <td className="p-3"><details><summary>View</summary>{p.tranId}<br />{new Date(p.createdAt).toLocaleString()}</details></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

