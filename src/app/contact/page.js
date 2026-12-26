"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setLoading(true);
    try {
      await api("/api/contact", { method: "POST", body: Object.fromEntries(new FormData(form)) });
      toast.success("Message sent");
      form.reset();
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  }

  return (
    <form onSubmit={submit} className="mx-auto my-10 flex max-w-lg flex-col gap-3 px-4">
      <h1 className="text-3xl font-bold text-green-900">Contact Us</h1>
      <p>Want to become a catering partner? Tell us about your business.</p>
      <input className="input" name="name" placeholder="Your name" required />
      <input className="input" name="email" type="email" placeholder="Email" required />
      <textarea className="input" name="message" rows={5} placeholder="Message" minLength={10} required />
      <button className="btn" disabled={loading}>{loading ? "Sending..." : "Send message"}</button>
    </form>
  );
}
