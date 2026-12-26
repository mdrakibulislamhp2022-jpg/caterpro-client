"use client";
import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { api } from "@/lib/api";

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function send(e) {
    e.preventDefault();
    if (!text.trim() || loading) return;
    const list = [...messages, { role: "user", text }];
    setMessages(list);
    setText("");
    setError("");
    setLoading(true);
    try {
      const { reply } = await api("/api/chat", { method: "POST", body: { messages: list } });
      setMessages([...list, { role: "model", text: reply }]);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open && (
        <div className="mb-3 flex h-96 w-[85vw] max-w-sm flex-col rounded-2xl bg-white p-3 shadow-2xl">
          <b className="text-green-900">CaterPro Assistant</b>
          <div className="my-2 flex-1 space-y-2 overflow-y-auto text-sm">
            <p>Tell me your event, guest count, budget and food choice.</p>
            {messages.map((m, i) => <p key={i} className={`whitespace-pre-wrap rounded-xl p-2 ${m.role === "user" ? "bg-amber-100" : "bg-stone-100"}`}>{m.text}</p>)}
            {loading && <p className="animate-pulse">Thinking...</p>}
            {error && <p className="text-red-700">{error}</p>}
          </div>
          <form onSubmit={send} className="flex gap-2">
            <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask something" maxLength={500} />
            <button className="btn" disabled={loading}>Send</button>
          </form>
        </div>
      )}
      <button className="btn ml-auto block" onClick={() => setOpen(!open)} aria-label="Open assistant">
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
