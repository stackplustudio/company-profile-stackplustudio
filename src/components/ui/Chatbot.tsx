"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, MessageSquare, Maximize2, Minimize2 } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/LoadingState";
import { sendChat } from "@/services/chatService";
import { cn } from "@/lib/utils";

type Message = { role: "bot" | "user"; text: string };

export default function Chatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "bot", text: "Hi! I'm the StackPlus Studio AI assistant. What would you like to know about our services?" }]);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const wasOpen = useRef(false);

  function close() { request.current?.abort(); setOpen(false); setMaximized(false); }
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (element.open) element.close();
    if (open) {
      if (maximized) element.showModal(); else element.show();
      field.current?.focus();
    } else if (wasOpen.current) trigger.current?.focus();
    wasOpen.current = open;
  }, [open, maximized]);
  useEffect(() => {
    if (open) end.current?.scrollIntoView({ behavior: "instant", block: "nearest" });
  }, [messages, loading, open]);
  useEffect(() => () => request.current?.abort(), []);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const controller = new AbortController();
    request.current = controller;
    setMessages((previous) => [...previous, { role: "user", text }]);
    setInput(""); setLoading(true);
    try {
      const answer = await sendChat(text, controller.signal);
      if (!controller.signal.aborted) setMessages((previous) => [...previous, { role: "bot", text: answer }]);
    } catch {
      if (!controller.signal.aborted) setMessages((previous) => [...previous, { role: "bot", text: "We could not reach the AI assistant. Try again, or contact our team through the Contact page." }]);
    } finally { setLoading(false); }
  }
  if (pathname.startsWith("/admin")) return null;

  return <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
    <dialog ref={dialog} id="stackplus-chat" aria-labelledby="chat-heading" aria-modal={maximized || undefined} onCancel={(event) => { event.preventDefault(); close(); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }} className={cn("fixed m-0 flex-col overflow-hidden border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-ink/40", open ? "flex" : "hidden", maximized ? "inset-0 h-dvh max-h-none w-full max-w-none rounded-none" : "bottom-24 left-auto right-4 top-auto h-[500px] max-h-[calc(100dvh-120px)] w-[calc(100vw-2rem)] max-w-[400px] rounded-2xl sm:right-6")}>
      <div className="flex shrink-0 items-center justify-between gap-2 bg-primary p-3 text-white">
        <div className="flex min-w-0 items-center gap-2"><Bot size={24} aria-hidden /><div><h2 id="chat-heading" className="text-sm font-bold">StackPlus AI</h2><p className="text-xs">Service assistant</p></div></div>
        <div className="flex gap-1">
          <button type="button" aria-label={maximized ? "Exit full screen" : "Full screen"} onClick={() => setMaximized(!maximized)} className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/15">{maximized ? <Minimize2 size={20} aria-hidden /> : <Maximize2 size={20} aria-hidden />}</button>
          <button type="button" aria-label="Close chat" onClick={close} className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/15"><X size={22} aria-hidden /></button>
        </div>
      </div>
      <div role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => <div key={index} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}><p className={cn("max-w-[90%] whitespace-pre-wrap break-words rounded-2xl p-3 text-sm leading-relaxed", message.role === "user" ? "bg-primary text-white" : "border border-line bg-white text-ink-dark")}><span className="sr-only">{message.role === "user" ? "You: " : "Assistant: "}</span>{message.text}</p></div>)}
        {loading && <p role="status" className="flex items-center gap-2 text-sm text-gray-600"><LoadingSpinner size={16} />Preparing a reply…</p>}<div ref={end} />
      </div>
      <div className="shrink-0 border-t border-line bg-white p-3">
        <p className="mb-3 text-xs leading-relaxed text-gray-600">Messages go to our external AI service. Avoid sensitive information. <Link href="/privacy" className="font-semibold text-primary underline">Privacy details</Link></p>
        <form onSubmit={submit} className="flex items-end gap-2">
          <div className="min-w-0 flex-1"><label htmlFor="chat-message" className="mb-1 block text-xs font-semibold">Your message</label><input ref={field} id="chat-message" value={input} onChange={(event) => setInput(event.target.value)} maxLength={2000} autoComplete="off" placeholder="Ask about our services" className="min-h-11 w-full rounded-xl border border-gray-500 bg-surface px-3 py-2 text-base" /></div>
          <button type="submit" aria-label="Send message" disabled={!input.trim() || loading} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white disabled:cursor-not-allowed disabled:opacity-50"><Send size={18} aria-hidden /></button>
        </form>
      </div>
    </dialog>
    <button ref={trigger} type="button" aria-label={open ? "Close chat" : "Open StackPlus AI chat"} aria-expanded={open} aria-controls="stackplus-chat" onClick={() => open ? close() : setOpen(true)} hidden={open && maximized} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark">{open ? <X size={24} aria-hidden /> : <MessageSquare size={24} aria-hidden />}</button>
  </div>;
}
