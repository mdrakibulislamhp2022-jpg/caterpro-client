"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const business = [["businessName", "Business name"], ["businessDescription", "Business description"], ["address", "Business address"], ["businessImage", "Business image URL"]];

export default function Profile() {
  const { data: session } = authClient.useSession();
  const [saving, setSaving] = useState(false);
  if (!session) return <p className="animate-pulse">Loading...</p>;
  const user = session.user;
  const fields = [["name", "Full name"], ["phone", "Contact number"], ["image", "Profile image URL"], ...(user.role === "manager" ? business : [])];

  async function save(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    setSaving(true);
    const { error } = await authClient.updateUser({ ...data, image: data.image || null });
    setSaving(false);
    if (error) return toast.error(error.message || "Update failed");
    toast.success("Profile updated");
  }

  return (
    <form onSubmit={save} className="flex max-w-lg flex-col gap-3">
      <h1 className="text-2xl font-bold">My Profile</h1>
      {user.image && <img src={user.image} alt={user.name} className="h-24 w-24 rounded-full object-cover" />}
      <p>{user.email}</p>
      {fields.map(([key, label]) => (
        <label key={key}>{label}<input className="input" name={key} defaultValue={user[key] || ""} required={key === "name"} /></label>
      ))}
      <button className="btn" disabled={saving}>{saving ? "Saving..." : "Save changes"}</button>
    </form>
  );
}
