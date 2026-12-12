"use client";
import { Phone } from "lucide-react";
import { useApi } from "@/lib/use-api";

export function waLink(phone: string, text = "") {
  const d = phone.replace(/\D/g, "").replace(/^0/, "");
  return `https://wa.me/${d.length === 10 ? "91" + d : d}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function WhatsAppIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" /><path d="M8.6 7.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .6.5l.8 2c.1.2 0 .4-.1.5l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.700 2.100 2.900 2.600.2.1.4.1.5-.1l.7-.9c.2-.2.3-.2.6-.1l1.9.9c.3.1.4.2.4.4 0 .5-.2 1.2-.7 1.5-.6.5-1.700.6-3-.1-2.900-1.200-4.800-4.200-5.200-5.300-.3-1 .1-2.100.6-2.600Z" /></svg>;
}

export function ContactButtons({ phone, message }: { phone?: string | null; message?: string }) {
  if (!phone || phone.replace(/\D/g, "").length < 10) return null;
  return <span className="contact-buttons">
    <a className="small-button contact-call" href={`tel:${phone}`}><Phone size={16} aria-hidden="true" /> Call</a>
    <a className="small-button contact-wa" target="_blank" rel="noreferrer" href={waLink(phone, message)}><WhatsAppIcon /> WhatsApp</a>
  </span>;
}

export function CafeContact() {
  const { data } = useApi<{ phone?: string | null }>("/settings/public");
  if (!data?.phone) return null;
  return <div className="panel"><b>Contact Crescent Cafe</b><div style={{ marginTop: 8 }}><ContactButtons phone={data.phone} message="Hi Crescent Cafe, I need help." /></div></div>;
}

export function PoweredBy() {
  // eslint-disable-next-line @next/next/no-img-element
  return <p className="powered-by">Powered by <img src="/assets/nefeon-n.webp" alt="" width={24} height={24} /> <b>Nefeon</b></p>;
}
