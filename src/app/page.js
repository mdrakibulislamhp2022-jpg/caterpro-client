"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { api } from "@/lib/api";
import Testimonials from "@/components/Testimonials";
import PackageCard from "@/components/PackageCard";

const steps = ["Explore catering packages", "Submit your event requirements", "Get your booking confirmed", "Enjoy your event"];
const reasons = ["Verified Catering Partners", "Flexible Catering Packages", "Transparent Pricing", "Easy Booking Management", "Secure Online Payments"];

function Section({ title, children }) {
  return (
    <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold text-green-900">{title}</h2>
      {children}
    </motion.section>
  );
}

export default function Home() {
  const [items, setItems] = useState(null);
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    api("/api/packages?limit=6").then((d) => setItems(d.items)).catch(() => setItems([]));
    api("/api/categories").then(setCategories).catch(() => {});
  }, []);

  return (
    <main>
      <section className="bg-green-950 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold">Good food for every gathering</h1>
            <p className="my-4">Compare catering packages, book your event and pay after the service is done.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/packages" className="btn !bg-amber-700">Explore Catering Services</Link>
              <Link href="/contact" className="rounded-xl border px-5 py-2">Become a Catering Partner</Link>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1555244162-803834f70033?w=800" alt="Catering buffet" className="h-80 w-full rounded-3xl object-cover" />
        </div>
      </section>
      <Section title="Featured Packages">
        {!items ? <p className="animate-pulse">Loading...</p> : !items.length ? <p>No packages available yet.</p> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <PackageCard key={p._id} item={p} />)}</div>
        )}
        <Link href="/packages" className="btn mt-6 inline-block">All Packages</Link>
      </Section>
      <Section title="How CaterPro Works">
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((s, i) => <div key={s} className="rounded-2xl bg-white p-5 shadow"><b className="text-3xl text-amber-700">{i + 1}</b><p>{s}</p></div>)}
        </div>
      </Section>
      <Section title="Popular Categories">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => <div key={c._id} className="overflow-hidden rounded-2xl bg-white shadow"><img src={c.image} alt={c.name} className="h-28 w-full object-cover" /><p className="p-3 font-semibold">{c.name}</p></div>)}
        </div>
      </Section>
      <Section title="Why Choose CaterPro?">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((r) => <div key={r} className="rounded-2xl border border-amber-700 p-4 font-semibold">{r}</div>)}
        </div>
      </Section>
      <Testimonials />
      <Section title="Grow your catering business">
        <p className="mb-4">Join CaterPro and manage packages, bookings and events in one place.</p>
        <Link href="/contact" className="btn">Join as a Partner</Link>
      </Section>
    </main>
  );
}

