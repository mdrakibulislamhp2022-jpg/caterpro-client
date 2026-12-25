"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

const dish = { name: "", description: "", category: "Main Course", image: "" };
const blank = { name: "", description: "", category: "", image: "", price: "", minGuests: "", additionalInfo: "", available: true, menu: [dish] };

export default function MyPackages() {
  const [items, setItems] = useState(null);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  const load = () => api("/api/packages/mine", { secure: true }).then(setItems).catch((e) => { setItems([]); toast.error(e.message); });
  useEffect(() => {
    load();
    api("/api/categories").then(setCategories).catch(() => {});
  }, []);

  const set = (key, value) => setForm({ ...form, [key]: value });
  const setDish = (i, key, value) => set("menu", form.menu.map((m, n) => (n === i ? { ...m, [key]: value } : m)));
  const input = (key, label, type = "text") => (
    <input className="input" type={type} min={type === "number" ? 1 : undefined} placeholder={label} value={form[key]} onChange={(e) => set(key, e.target.value)} required />
  );

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api(form._id ? `/api/packages/${form._id}` : "/api/packages", { method: form._id ? "PUT" : "POST", body: form, secure: true });
      toast.success("Package saved");
      setForm(null);
      load();
    } catch (error) {
      toast.error(error.message);
    }
    setSaving(false);
  }

  async function remove(id) {
    if (!confirm("Delete this package?")) return;
    try {
      await api(`/api/packages/${id}`, { method: "DELETE", secure: true });
      toast.success("Package deleted");
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  if (form) return (
    <form onSubmit={save} className="mx-auto flex max-w-2xl flex-col gap-3">
      <h1 className="text-2xl font-bold">{form._id ? "Edit" : "New"} Package</h1>
      {input("name", "Package name")}
      {input("description", "Description")}
      <select className="input" value={form.category} onChange={(e) => set("category", e.target.value)} required>
        <option value="">Select category</option>
        {categories.map((c) => <option key={c._id}>{c.name}</option>)}
      </select>
      {input("image", "Package image URL", "url")}
      {input("price", "Price per person (BDT)", "number")}
      {input("minGuests", "Minimum guests", "number")}
      <textarea className="input" placeholder="Additional information" value={form.additionalInfo} onChange={(e) => set("additionalInfo", e.target.value)} />
      <label><input type="checkbox" checked={form.available} onChange={(e) => set("available", e.target.checked)} /> Available for booking</label>
      <h2 className="text-xl font-bold">Menu Items</h2>
      {form.menu.map((m, i) => (
        <div key={i} className="grid gap-2 rounded-xl bg-white p-3 shadow">
          <input className="input" placeholder="Item name" value={m.name} onChange={(e) => setDish(i, "name", e.target.value)} required />
          <input className="input" placeholder="Short description" value={m.description} onChange={(e) => setDish(i, "description", e.target.value)} required />
          <select className="input" value={m.category} onChange={(e) => setDish(i, "category", e.target.value)}>
            {["Appetizer", "Main Course", "Dessert", "Beverage"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <input className="input" type="url" placeholder="Item image URL (optional)" value={m.image} onChange={(e) => setDish(i, "image", e.target.value)} />
          {form.menu.length > 1 && <button type="button" className="text-red-700" onClick={() => set("menu", form.menu.filter((_, n) => n !== i))}>Remove item</button>}
        </div>
      ))}
      <button type="button" className="btn" onClick={() => set("menu", [...form.menu, dish])}>Add menu item</button>
      <button className="btn" disabled={saving}>{saving ? "Saving..." : "Save package"}</button>
      <button type="button" onClick={() => setForm(null)}>Cancel</button>
    </form>
  );

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Packages</h1>
        <button className="btn" onClick={() => setForm(blank)}>Create Package</button>
      </div>
      {!items ? <p className="animate-pulse">Loading...</p> : !items.length ? <p>No packages yet.</p> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p._id} className="flex flex-col gap-2 rounded-2xl bg-white p-4 shadow">
              <img src={p.image} alt={p.name} className="h-40 w-full rounded-xl object-cover" />
              <h3 className="font-bold">{p.name}</h3>
              <p>{p.price} BDT | {p.available ? "Available" : "Unavailable"}</p>
              <details><summary>Menu ({p.menu.length})</summary>{p.menu.map((m, i) => <p key={i}>{m.name} - {m.category}</p>)}</details>
              <div className="mt-auto flex gap-3">
                <button className="btn" onClick={() => setForm(p)}>Edit</button>
                <button className="text-red-700" onClick={() => remove(p._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
