"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

export default function UserList({ role }) {
  const [users, setUsers] = useState(null);
  const [search, setSearch] = useState("");
  const load = () => api(`/api/admin/users?${new URLSearchParams({ role, search })}`, { secure: true }).then(setUsers).catch((e) => { setUsers([]); toast.error(e.message); });
  useEffect(() => { load(); }, [search]);

  async function update(id, body) {
    if (!confirm("Are you sure?")) return;
    try {
      await api(`/api/admin/users/${id}`, { method: "PATCH", body, secure: true });
      toast.success("Updated");
      load();
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold capitalize">{role}s</h1>
      <input className="input mb-4" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} />
      {!users ? <p className="animate-pulse">Loading...</p> : !users.length ? <p>No users found.</p> : users.map((u) => (
        <div key={u._id} className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow">
          <details>
            <summary>{u.name} ({u.email})</summary>
            <p>Phone: {u.phone || "Not given"}</p>
            <p>Joined: {new Date(u.createdAt).toLocaleDateString()}</p>
          </details>
          <div className="flex gap-3">
            <select className="input" value={u.role} onChange={(e) => update(u._id, { role: e.target.value })}>
              {["customer", "manager", "admin"].map((r) => <option key={r}>{r}</option>)}
            </select>
            <button className="btn" onClick={() => update(u._id, { isActive: u.isActive === false })}>{u.isActive === false ? "Activate" : "Deactivate"}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
