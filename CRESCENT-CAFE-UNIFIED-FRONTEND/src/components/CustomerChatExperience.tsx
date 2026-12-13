"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, MessageCircle, Plus, Send } from "lucide-react";
import { api, formatDate, messageOf } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { ChatRoom, useOpenChat } from "@/components/ChatRoom";

type Conversation = { id: string; kind: string; subject?: string | null; status: string; last_message_at?: string | null; unread_count?: number };
type ChatMessage = { id: number; body: string; sender_role: string; created_at: string };

export function CustomerChatExperience() {
  const auth = useAuth();
  const cafePhone = (process.env.NEXT_PUBLIC_CAFE_WHATSAPP || "").replace(/\D/g, "");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const { openId, open, close } = useOpenChat();
  const selected = conversations.find((c) => c.id === openId) ?? null;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadConversations = useCallback(async () => {
    const items = await api<Conversation[]>("/chat/conversations?limit=60");
    setConversations(items);
  }, []);

  const loadMessages = useCallback(async (conversationId: string) => {
    const result = await api<{ items: ChatMessage[] }>(`/chat/conversations/${conversationId}/messages?limit=80`);
    setMessages(result.items || []);
    await api(`/chat/conversations/${conversationId}/read`, { method: "POST", body: JSON.stringify({}) }).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!auth.ready || auth.role !== "customer") return;
    let active = true;
    setError("");
    api<Conversation[]>("/chat/conversations?limit=60").then((items) => {
      if (!active) return;
      setConversations(items);
    }).catch((e) => setError(messageOf(e)));
    return () => { active = false; };
  }, [auth.ready, auth.role]);

  useEffect(() => {
    if (!selected?.id) { setMessages([]); return; }
    let active = true;
    loadMessages(selected.id).catch((e) => { if (active) setError(messageOf(e)); });
    const refreshOnEvent = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (detail?.type === "chat.message" && detail?.data?.conversation_id === selected.id) {
        void loadMessages(selected.id).catch((e) => setError(messageOf(e)));
      }
    };
    window.addEventListener("crescent:event", refreshOnEvent);
    return () => { active = false; window.removeEventListener("crescent:event", refreshOnEvent); };
  }, [selected?.id, loadMessages]);

  const createConversation = async () => {
    setBusy(true); setError(""); setSuccess("");
    try {
      const created = await api<Conversation>("/chat/conversations", { method: "POST", body: JSON.stringify({ subject: "Customer support" }) });
      await loadConversations();
      open(created.id);
    } catch (e) { setError(messageOf(e)); }
    finally { setBusy(false); }
  };

  const send = async (body: string) => {
    if (!selected) return false;
    setError("");
    try {
      await api(`/chat/conversations/${selected.id}/messages`, { method: "POST", body: JSON.stringify({ body }) });
      await loadMessages(selected.id);
      await loadConversations();
      return true;
    } catch (e) { setError(messageOf(e)); return false; }
  };

  if (!auth.ready) return <main className="container"><div className="empty-state">Loading account…</div></main>;
  if (auth.role !== "customer") return <main className="container" style={{ maxWidth: 620, paddingTop: 28 }}><div className="panel"><h1>Customer support</h1><p>Sign in to open a support conversation with Crescent Cafe.</p><Link className="gold-button" href="/login">Customer sign in</Link></div></main>;

  return <main className="container" style={{ paddingTop: 18, paddingBottom: 40 }}>
    <Link href="/" className="text-link"><ArrowLeft size={16}/> Back to cafe</Link>
    <div className="page-heading"><div><h1>Customer Support</h1><p>Message the Crescent Cafe team about an order or your visit.</p></div><div className="action-row">{cafePhone.length >= 8 && <><a className="outline-button" href={`tel:+${cafePhone}`}><MessageCircle size={15}/> Call cafe</a><a className="outline-button" href={`https://wa.me/${cafePhone}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp cafe</a></>}<button className="gold-button" onClick={() => void createConversation()} disabled={busy}><Plus size={17}/> New conversation</button></div></div>
    {error && <div className="error-box" style={{ marginBottom: 12 }}>{error}</div>}
    {success && <div className="success-box" style={{ marginBottom: 12 }}>{success}</div>}
    <section className="panel wa-list">{conversations.length ? conversations.map((c) => <button key={c.id} type="button" className="wa-item" onClick={() => { setMessages([]); open(c.id); }}>
      <span className="wa-avatar" aria-hidden="true">C</span>
      <span className="wa-item-text"><b>Crescent Cafe</b><small>{c.status === "closed" ? "Closed" : c.subject || "Cafe support"}</small></span>
      <span className="wa-item-meta"><small>{formatDate(c.last_message_at || "")}</small>{!!c.unread_count && <i>{c.unread_count}</i>}</span>
    </button>) : <div className="empty-state">No chats yet. Tap New conversation.</div>}</section>
    {selected && <ChatRoom key={selected.id} title="Crescent Cafe" closed={selected.status === "closed"} error={error} onBack={close} onSend={send}
      messages={messages.map((m) => ({ id: m.id, body: m.body, created_at: m.created_at, mine: m.sender_role === "customer" }))} />}
  </main>;
}
