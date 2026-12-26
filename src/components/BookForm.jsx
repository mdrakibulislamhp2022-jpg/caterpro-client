"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function BookForm({ id }) {
  const [item, setItem] = useState(null);
  const [guests, setGuests] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();
  useEffect(() => { api(`/api/packages/${id}`).then(setItem).catch((e) => toast.error(e.message)); }, [id]);

  async function submit(e) {
    e.preventDefault();
    const body = { ...Object.fromEntries(new FormData(e.target)), packageId: id };
    setSaving(true);
    try {
      await api("/api/bookings", { method: "POST", body, secure: true });
      toast.success("Booking submitted");
      router.push("/dashboard/customer/bookings");
    } catch (error) {
      toast.error(error.message);
    }
    setSaving(false);
  }

  if (!item) return <p className="p-10 text-center">Loading...</p>;
  return (
    <form onSubmit={submit} className="mx-auto my-8 flex max-w-lg flex-col gap-3 px-4">
      <h1 className="text-2xl font-bold">Book {item.name}</h1>
      <input className="input" name="eventType" placeholder="Event type" required />
      <input className="input" name="eventDate" type="datetime-local" required />
      <input className="input" name="location" placeholder="Event location" required />
      <input className="input" name="phone" placeholder="Contact number" required />
      <input className="input" name="guests" type="number" min={item.minGuests} placeholder={`Guests (min ${item.minGuests})`} value={guests} onChange={(e) => setGuests(e.target.value)} required />
      <textarea className="input" name="requirements" placeholder="Special requirements" />
      <p className="font-bold">Total: {item.price * Number(guests)} BDT</p>
      <button className="btn" disabled={saving}>{saving ? "Submitting..." : "Submit request"}</button>
    </form>
  );
}
