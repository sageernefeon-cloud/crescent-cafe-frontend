"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Clock, Send } from "lucide-react";

export type RoomMessage = { id: string | number; body: string; created_at: string; mine: boolean };

/** Open chat id that the phone's Back button can close. */
export function useOpenChat() {
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => {
    const onPop = () => setOpenId(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const open = (id: string) => { window.history.pushState({ chat: id }, ""); setOpenId(id); };
  return { openId, open, close: () => window.history.back() };
}

const dayLabel = (date: Date) => {
  const now = new Date();
  const yesterday = new Date(now.getTime() - 86400000);
  if (date.toDateString() === now.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

export function ChatRoom({ title, messages, closed, error, action, onBack, onSend }: {
  title: string; messages: RoomMessage[]; closed: boolean; error?: string | null;
  action?: React.ReactNode; onBack: () => void; onSend: (body: string) => Promise<boolean>;
}) {
  const [text, setText] = useState("");
  const [pending, setPending] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const sorted = [...messages].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages.length, pending]);
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    const body = text.trim();
    if (!body || pending) return;
    setText(""); setPending(body);
    const ok = await onSend(body);
    setPending("");
    if (!ok) setText(body);
  };

  let lastDay = "";
  return <div className="wa-room">
    <header className="wa-head">
      <button type="button" className="wa-back" onClick={onBack} aria-label="Back to chats"><ArrowLeft size={22} /></button>
      <span className="wa-avatar" aria-hidden="true">{title.charAt(0).toUpperCase()}</span>
      <b>{title}</b>{action}
    </header>
    <div className="wa-log" ref={log} role="log" aria-live="polite">
      {sorted.map((m) => {
        const date = new Date(m.created_at);
        const day = dayLabel(date);
        const showDay = day !== lastDay;
        lastDay = day;
        return <div key={m.id} className="wa-row">
          {showDay && <span className="wa-day">{day}</span>}
          <p className={`wa-msg${m.mine ? " mine" : ""}`}>{m.body}<small>{date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}{m.mine && <Check size={14} aria-label="Sent" />}</small></p>
        </div>;
      })}
      {pending && <div className="wa-row"><p className="wa-msg mine">{pending}<small><Clock size={12} aria-label="Sending" /></small></p></div>}
    </div>
    {error && <div className="wa-note">{error}</div>}
    {closed ? <div className="wa-note">This conversation is closed.</div> : <form className="wa-compose" onSubmit={send}>
      <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Message" aria-label="Message" enterKeyHint="send" />
      <button type="submit" aria-label="Send" disabled={!text.trim() || !!pending} onPointerDown={(e) => e.preventDefault()}><Send size={20} /></button>
    </form>}
  </div>;
}
