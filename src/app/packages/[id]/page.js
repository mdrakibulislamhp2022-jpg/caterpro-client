"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api(`/api/packages/${id}`).then(setItem).catch((e) => setError(e.message)); }, [id]);

  if (error) return <p className="p-10 text-center text-red-700">{error}</p>;
  if (!item) return <p className="animate-pulse p-10 text-center">Loading...</p>;

  return (
    <main className="mx-auto max-w-5xl p-4">
      <img src={item.image} alt={item.name} className="h-80 w-full rounded-2xl object-cover" />
      <p className="mt-4 text-amber-700">{item.category}</p>
      <h1 className="text-3xl font-bold text-green-900">{item.name}</h1>
      <p className="my-2">{item.description}</p>
      <p className="font-semibold">{item.price} BDT per person | Minimum {item.minGuests} guests</p>
      <p>By {item.managerName}</p>
      <p className="my-2">{item.additionalInfo}</p>
      <h2 className="my-4 text-2xl font-bold">Included Menu</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {item.menu.map((m, i) => (
          <div key={i} className="flex gap-3 rounded-xl bg-white p-3 shadow">
            {m.image && <img src={m.image} alt={m.name} className="h-20 w-20 rounded-lg object-cover" />}
            <div>
              <h3 className="font-bold">{m.name}</h3>
              <p className="text-sm text-amber-700">{m.category}</p>
              <p className="text-sm">{m.description}</p>
            </div>
          </div>
        ))}
      </div>
      <Link href={`/book/${item._id}`} className="btn my-6 inline-block">Book This Package</Link>
    </main>
  );
}
