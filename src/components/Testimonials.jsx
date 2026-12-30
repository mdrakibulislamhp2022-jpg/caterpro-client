"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Testimonials() {
  const [items, setItems] = useState([]);
  useEffect(() => { api("/api/reviews").then(setItems).catch(() => {}); }, []);
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold text-green-900">What customers say</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <div key={r._id} className="rounded-2xl bg-white p-4 shadow">
            <b className="text-amber-700">{r.rating} / 5 stars</b>
            <p className="my-2">{r.comment}</p>
            <p className="text-sm text-stone-600">{r.customerName} | {r.packageName}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
