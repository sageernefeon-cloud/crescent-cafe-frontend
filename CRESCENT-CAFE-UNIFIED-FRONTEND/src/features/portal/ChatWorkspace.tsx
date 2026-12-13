"use client";
import { useEffect } from "react";
import { api, messageOf } from "@/lib/api";
import { useDialogs } from "@/lib/dialogs";
import { formatDate } from "@/lib/format";
import { useApi } from "@/lib/use-api";
import { useAction } from "@/lib/use-action";
import { EmptyState, Feedback, Panel, StatusPill } from "@/components/ui/ui";
import type { AdminRider, ChatMessage, Conversation, CustomerRow, Paginated } from "@/lib/models";
import type { Role } from "@/lib/types";
import { ChatRoom, useOpenChat } from "@/components/ChatRoom";

export function ChatWorkspace({ role }: { role: Role }) {
  const conversations = useApi<Conversation[]>(`/chat/conversations?limit=${role === "admin" ? 80 : 60}`, { live: true });
  const { openId, open, close } = useOpenChat();
  const list = conversations.data ?? [];
  const selected = list.find((c) => c.id === openId) ?? null;
  const messages = useApi<Paginated<ChatMessage>>(selected ? `/chat/conversations/${selected.id}/messages?limit=70` : null, { live: true });
  const act = useAction(() => { messages.reload(); conversations.reload(); });
  const dialogs = useDialogs();
  const items = messages.data?.items ?? [];

  useEffect(() => {
    if (!selected || !messages.data) return;
    void api(`/chat/conversations/${selected.id}/read`, { method: "POST", body: JSON.stringify({}) }).catch(() => undefined);
  }, [selected, messages.data]);

  const send = async (body: string) => !!selected && !!(await act.run(() => api(`/chat/conversations/${selected.id}/messages`, { method: "POST", body: JSON.stringify({ body }) })));
  const nameOf = (c: Conversation) => c.participant?.name || (role === "admin" ? c.subject || "Conversation" : "Crescent Cafe");

  const startChat = async () => {
    try {
      const kind = await dialogs.form({ title: "Start a conversation", submitLabel: "Next", fields: [{ name: "who", label: "Message a", type: "select", required: true, options: [{ value: "rider", label: "Delivery rider" }, { value: "customer", label: "Customer" }] }] });
      if (!kind) return;
      let body: Record<string, string> | null = null;
      if (kind.who === "rider") {
        const riders = await api<AdminRider[]>("/admin/riders");
        if (!riders.length) { act.setError("There are no riders to message yet."); return; }
        const v = await dialogs.form({ title: "Choose a rider", submitLabel: "Start chat", fields: [{ name: "id", label: "Rider", type: "select", required: true, options: riders.map((r) => ({ value: r.id, label: `${r.name} (${r.phone})` })) }] });
        if (v) body = { rider_id: v.id };
      } else {
        const q = await dialogs.form({ title: "Find the customer", submitLabel: "Search", fields: [{ name: "q", label: "Name, e-mail or phone", required: true, maxLength: 80 }] });
        if (!q) return;
        const found = await api<Paginated<CustomerRow>>(`/admin/customers?limit=15&q=${encodeURIComponent(q.q.trim())}`);
        if (!found.items.length) { act.setError("No customer matches that search."); return; }
        const v = await dialogs.form({ title: "Choose a customer", submitLabel: "Start chat", fields: [{ name: "id", label: "Customer", type: "select", required: true, options: found.items.map((c) => ({ value: c.id, label: `${c.name} · ${c.phone || c.email || "no contact"}` })) }] });
        if (v) body = { customer_id: v.id };
      }
      if (!body) return;
      const made = await api<Conversation>("/chat/conversations/admin", { method: "POST", body: JSON.stringify(body) });
      conversations.reload(); open(made.id);
    } catch (e) { act.setError(messageOf(e)); }
  };
  const messageAdmin = async () => {
    try {
      const made = await api<Conversation>("/chat/conversations", { method: "POST", body: JSON.stringify({ subject: "Message from rider" }) });
      conversations.reload(); open(made.id);
    } catch (e) { act.setError(messageOf(e)); }
  };
  const closeChat = async () => {
    if (!selected) return;
    const ok = await dialogs.confirm({ title: "Close this conversation?", message: "Nobody can send new messages after it is closed.", confirmLabel: "Close conversation", danger: true });
    if (ok) await act.run(() => api(`/chat/conversations/${selected.id}/close`, { method: "POST", body: JSON.stringify({}) }), "Conversation closed.");
  };
  return (
    <div className="wa-list-screen">
      <Panel title="Chats" actions={role === "admin" ? <button className="small-button primary" onClick={() => void startChat()}>+ New chat</button> : role === "rider" ? <button className="small-button primary" disabled={act.busy} onClick={() => void messageAdmin()}>Message admin</button> : undefined}>
        <Feedback loading={conversations.loading} error={conversations.error || act.error} success={act.success} />
        {list.length ? <div className="wa-list">{list.map((c) => (
          <button key={c.id} type="button" className="wa-item" onClick={() => open(c.id)}>
            <span className="wa-avatar" aria-hidden="true">{nameOf(c).charAt(0).toUpperCase()}</span>
            <span className="wa-item-text"><b>{nameOf(c)}</b><small>{c.status === "closed" ? "Closed" : c.subject || "Support"}</small></span>
            <span className="wa-item-meta"><small>{formatDate(c.last_message_at)}</small>{!!c.unread_count && <i>{c.unread_count}</i>}</span>
          </button>))}</div> : <EmptyState title="No conversations yet">{role === "rider" ? "Tap “Message admin” to start a chat with the cafe." : role === "admin" ? "Tap “+ New chat” to message a rider or customer." : undefined}</EmptyState>}
      </Panel>
      {selected && <ChatRoom key={selected.id} title={nameOf(selected)} closed={selected.status === "closed"} error={messages.error || act.error} onBack={close} onSend={send}
        messages={items.map((m) => ({ id: m.id, body: m.body, created_at: m.created_at, mine: m.sender_role === role }))}
        action={role === "admin" && selected.status !== "closed" ? <button type="button" className="wa-close" disabled={act.busy} onClick={() => void closeChat()}>Close</button> : undefined} />}
    </div>
  );
}
