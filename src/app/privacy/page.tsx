// src/app/privacy/page.tsx
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata("Privacy policy", "How StackPlus Studio handles website enquiries, admin sessions and messages sent to third-party services.", "/privacy");

export default function PrivacyPage() {
  return (
    <section className="bg-background py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-ink">
        <h1 className="mb-2 text-4xl font-bold text-ink-dark">Privacy Policy</h1>
        <p className="mb-10 text-sm text-ink/80">Last updated: December 1, 2026</p>
        <div className="space-y-8 leading-relaxed">
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">Information we collect</h2>
            <p>When you contact us through our forms, WhatsApp or email, we receive the details you share, such as your name, email address, phone number and project description.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">How we use it</h2>
            <p>We use this information only to reply to your enquiry, prepare proposals and deliver services you request. We do not sell your personal data.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">Third-party services</h2>
            <p>Our website uses Vercel for hosting and public image storage, and Neon for CMS data. FormSubmit handles form enquiries. Booking links open Calendly; WhatsApp, email and social links open their respective services. These services have their own privacy terms. We have not set a public retention period for AI messages; contact us before sharing information that requires a specific retention agreement.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">AI assistant</h2>
            <p>When you send a chat message, your browser sends its text to our external AI backend hosted on Hugging Face Spaces. Responses may be inaccurate. Do not send passwords, payment details or other sensitive information. Contact us if you need clarification about processing or retention before using chat.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">Admin sessions</h2>
            <p>The CMS uses an essential, HTTP-only session cookie that expires after eight hours. Signing out revokes the account’s active sessions. Public visitors do not need a CMS account.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">Your rights</h2>
            <p>You may ask us to access, correct or delete your personal data at any time.</p></div>
          <div><h2 className="mb-2 text-xl font-bold text-ink-dark">Contact</h2>
            <p>Questions about this policy? Email <a className="font-semibold text-primary hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div>
        </div>
      </div>
    </section>
  );
}
