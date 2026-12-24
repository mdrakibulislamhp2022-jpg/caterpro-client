"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import PackageCard from "@/components/PackageCard";

const empty = { search: "", category: "", minPrice: "", maxPrice: "", sort: "", page: 1 };

export default function Packages() {
  const [query, setQuery] = useState(empty);
  const [data, setData] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => { api("/api/categories").then(setCategories).catch(() => {}); }, []);
  useEffect(() => {
    let active = true;
    api(`/api/packages?${new URLSearchParams(query)}`)
      .then((d) => { if (active) { setData(d); setError(""); } })
      .catch((e) => active && setError(e.message));
    return () => { active = false; };
  }, [query]);

  const change = (e) => setQuery({ ...query, [e.target.name]: e.target.value, page: 1 });
  const field = (name, placeholder, type = "text") => (
    <input className="input" name={name} type={type} placeholder={placeholder} value={query[name]} onChange={change} />
  );

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h1 className="my-4 text-3xl font-bold text-green-900">Catering Packages</h1>
      <div className="grid gap-3 md:grid-cols-6">
        {field("search", "Search by name")}
        <select className="input" name="category" value={query.category} onChange={change}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c._id}>{c.name}</option>)}
        </select>
        {field("minPrice", "Min price", "number")}
        {field("maxPrice", "Max price", "number")}
        <select className="input" name="sort" value={query.sort} onChange={change}>
          <option value="">Newest</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
        <button className="btn" onClick={() => setQuery(empty)}>Clear</button>
      </div>
      {error ? <p className="py-10 text-red-700">{error}</p> : !data ? <p className="animate-pulse py-10">Loading...</p> : (
        <>
          <p className="my-4">{data.total} packages found</p>
          {!data.items.length && <p className="py-10">No packages available.</p>}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((p) => <PackageCard key={p._id} item={p} />)}
          </div>
          <div className="my-6 flex justify-center gap-2">
            {Array.from({ length: data.pages }, (_, i) => (
              <button key={i} onClick={() => setQuery({ ...query, page: i + 1 })} className={`rounded-lg px-4 py-2 ${data.page === i + 1 ? "bg-green-900 text-white" : "bg-white"}`}>{i + 1}</button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
