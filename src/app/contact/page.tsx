import { pageMetadata } from "@/lib/metadata";
import ReachUs from "@/components/sections/ReachUs";
import CTA from "@/components/sections/CTA";

export const metadata = pageMetadata("Contact our team", "Discuss your website, mobile app, AI chatbot or design project with StackPlus Studio by email, WhatsApp or a scheduled call.", "/contact");

export default function ContactPage() {
  return (
    <>
      <ReachUs />
      <CTA />
    </>
  );
}
