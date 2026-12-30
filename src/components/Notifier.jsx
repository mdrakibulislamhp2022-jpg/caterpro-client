"use client";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";

const messages = { confirmed: "was accepted", rejected: "was rejected", completed: "is completed, you can pay now" };

export default function Notifier() {
  useEffect(() => {
    api("/api/bookings", { secure: true }).then((items) => {
      items.filter((b) => messages[b.status] && b.paymentStatus === "pending").forEach((b) => {
        const key = `seen:${b._id}:${b.status}`;
        try {
          if (localStorage.getItem(key)) return;
          localStorage.setItem(key, "1");
        } catch {}
        toast(`${b.packageName} ${messages[b.status]}`, { id: key, duration: 6000 });
      });
    }).catch(() => {});
  }, []);
  return null;
}

