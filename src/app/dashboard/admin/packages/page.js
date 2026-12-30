"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function AdminPackages() {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(null);
  const load = () => api("/api/admin/packages", { secure: true }).then(setItems).catch((e) => { setItems([]); toast.error(e.message); });
  useEffect(() => { load(); }, []);

  async function send(path, method, body) {
    try {
      await api(path, { method, body, secure: true });
      toast.success("Done");
      setForm(null);
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (form) return (
    <form onSubmit={(e) => { e.preventDefault(); send(`/api/packages/${form._id}`, "PUT", form); }} className="flex max-w-lg flex-col gap-2">
      <h1 className="text-2xl font-bold">Edit package</h1>
      {["name", "description", "price", "minGuests"].map((key) => <label key={key}>{key}<input className="input" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required /></label>)}
      <button className="btn">Save</button>
      <button type="button" onClick={() => setForm(null)}>Cancel</button>
    </form>
  );

  if (!items) return <p className="animate-pulse">Loading...</p>;
  const list = items.filter((p) => `${p.name} ${p.category} ${p.managerName}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">All Packages</h1>
      <input className="input mb-4" placeholder="Search by name, category or manager" value={search} onChange={(e) => setSearch(e.target.value)} />
      {!list.length && <p>No packages found.</p>}
      {list.map((p) => (
        <div key={p._id} className="mb-3 rounded-2xl bg-white p-4 shadow">
          <h3 className="font-bold">{p.name}</h3>
          <p>{p.category} | {p.price} BDT | {p.managerName} | {p.isActive ? "Visible" : "Hidden"}</p>
          <details><summary>Details and menu</summary><p>{p.description}</p>{p.menu.map((m, i) => <p key={i}>{m.name} - {m.category}: {m.description}</p>)}</details>
          <div className="mt-2 flex gap-3">
            <button className="btn" onClick={() => setForm(p)}>Edit</button>
            <button className="btn" onClick={() => send(`/api/admin/packages/${p._id}`, "PATCH", { isActive: !p.isActive })}>{p.isActive ? "Hide" : "Show"}</button>
            <button className="text-red-700" onClick={() => confirm("Remove this package?") && send(`/api/packages/${p._id}`, "DELETE")}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}
