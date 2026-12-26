"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "@/lib/api";

function Chart({ title, data, value = "count", label = "_id" }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow">
      <h2 className="mb-2 font-bold">{title}</h2>
      {!data.length ? <p>No data yet.</p> : (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}><XAxis dataKey={label} /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey={value} fill="#14532d" /></BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/api/admin/stats", { secure: true }).then(setData).catch((e) => setError(e.message)); }, []);
  if (error) return <p className="text-red-700">{error}</p>;
  if (!data) return <p className="animate-pulse">Loading...</p>;
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Admin Overview</h1>
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(data.cards).map(([name, n]) => <div key={name} className="rounded-2xl bg-white p-4 shadow"><p>{name}</p><b className="text-2xl">{n}</b></div>)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Chart title="Monthly revenue" data={data.monthly} value="amount" />
        <Chart title="Booking status" data={data.statuses} />
        <Chart title="Popular packages" data={data.popular} />
        <Chart title="Bookings per manager" data={data.perManager} label="name" />
      </div>
    </div>
  );
}
