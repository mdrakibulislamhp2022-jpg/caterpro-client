"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

const blank = { name: "", description: "", image: "" };

export default function Categories() {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(blank);
  const load = () => api("/api/categories").then(setItems).catch((e) => { setItems([]); toast.error(e.message); });
  useEffect(() => { load(); }, []);

  async function send(path, method, body) {
    try {
      await api(path, { method, body, secure: true });
      toast.success("Done");
      setForm(blank);
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  function save(e) {
    e.preventDefault();
    send(form._id ? `/api/categories/${form._id}` : "/api/categories", form._id ? "PUT" : "POST", form);
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Categories</h1>
      <form onSubmit={save} className="mb-6 flex max-w-lg flex-col gap-2">
        {Object.keys(blank).map((key) => <input key={key} className="input" placeholder={key === "image" ? "Image URL" : key} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} required />)}
        <button className="btn">{form._id ? "Update category" : "Add category"}</button>
        {form._id && <button type="button" onClick={() => setForm(blank)}>Cancel</button>}
      </form>
      {!items ? <p className="animate-pulse">Loading...</p> : !items.length ? <p>No categories.</p> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <div key={c._id} className="rounded-2xl bg-white p-4 shadow">
              <img src={c.image} alt={c.name} className="h-32 w-full rounded-xl object-cover" />
              <h3 className="font-bold">{c.name}</h3>
              <p>{c.description}</p>
              <div className="mt-2 flex gap-3">
                <button className="btn" onClick={() => setForm(c)}>Edit</button>
                <button className="text-red-700" onClick={() => confirm("Delete this category?") && send(`/api/categories/${c._id}`, "DELETE")}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
