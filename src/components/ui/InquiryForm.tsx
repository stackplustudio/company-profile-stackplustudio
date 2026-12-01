"use client";

import Link from "next/link";
import { useState } from "react";
import { LoadingSpinner } from "@/components/ui/LoadingState";
import { FORMSUBMIT_ACTION, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function InquiryForm({ id, full = false, onBlue = false, subject }: { id: string; full?: boolean; onBlue?: boolean; subject: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const fieldClass = "min-h-11 w-full rounded-xl border border-gray-500 bg-white px-4 py-3 text-base text-ink-dark placeholder:text-gray-600";
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORMSUBMIT_ACTION.replace("formsubmit.co/", "formsubmit.co/ajax/"), { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
      const result = await response.json();
      if (!response.ok || (result.success !== true && result.success !== "true")) throw new Error("Enquiry not accepted");
      form.reset();
      setStatus("success");
    } catch { setStatus("error"); }
  }
  return <div>
    <form action={FORMSUBMIT_ACTION} method="POST" onSubmit={submit} aria-label={full ? "Project enquiry" : "Request an email reply"} className={cn("space-y-5", !full && "rounded-2xl border border-line bg-white p-4 text-ink-dark sm:p-5")}>
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_captcha" value="false" />
      <div className="hidden" aria-hidden="true"><label htmlFor={`${id}-honey`}>Leave this field empty</label><input id={`${id}-honey`} name="_honey" tabIndex={-1} autoComplete="off" /></div>
      {full && <div><label htmlFor={`${id}-name`} className="mb-2 block text-sm font-semibold">Full name</label><input id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} className={fieldClass} /></div>}
      <div><label htmlFor={`${id}-email`} className="mb-2 block text-sm font-semibold">Email address</label><input id={`${id}-email`} type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={fieldClass} /></div>
      {full && <>
        <div><label htmlFor={`${id}-subject`} className="mb-2 block text-sm font-semibold">What would you like to discuss?</label><input id={`${id}-subject`} name="subject" required maxLength={200} className={fieldClass} /></div>
        <div><label htmlFor={`${id}-message`} className="mb-2 block text-sm font-semibold">Project details</label><textarea id={`${id}-message`} name="message" required maxLength={5000} rows={5} className={fieldClass} /></div>
      </>}
      <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60">{status === "sending" && <LoadingSpinner size={16} />}{status === "sending" ? "Sending enquiry…" : full ? "Send project enquiry" : "Request an email reply"}</button>
      <p className="text-xs leading-relaxed text-gray-600">FormSubmit processes this enquiry. <Link href="/privacy" className="font-semibold text-primary underline">How we handle your information</Link></p>
    </form>
    <div role="status" aria-live="polite" className={cn("mt-3 text-sm leading-relaxed", onBlue ? "text-white" : "text-ink-dark")}>
      {status === "success" && "The delivery service accepted your enquiry. If you do not hear back, please email our team directly."}
      {status === "error" && <>We could not confirm your enquiry was sent. Try again or email <a href={`mailto:${SITE.email}`} className="font-semibold underline">{SITE.email}</a>.</>}
    </div>
  </div>;
}
