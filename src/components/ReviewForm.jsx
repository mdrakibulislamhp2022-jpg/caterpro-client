"use client";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function ReviewForm({ id }) {
  async function submit(e) {
    e.preventDefault();
    try {
      await api(`/api/reviews/${id}`, { method: "POST", body: Object.fromEntries(new FormData(e.target)), secure: true });
      toast.success("Review saved");
    } catch (error) {
      toast.error(error.message);
    }
  }
  return (
    <form onSubmit={submit} className="mt-3 flex flex-col gap-2">
      <select className="input" name="rating" defaultValue="5">{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select>
      <textarea className="input" name="comment" placeholder="Write your review" minLength={5} maxLength={300} required />
      <button className="btn">Submit review</button>
    </form>
  );
}
