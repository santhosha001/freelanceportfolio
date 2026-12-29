import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact & Strategy Call",
  description:
    "Connect via WhatsApp or email, start your project inquiry, or book a 1-on-1 strategy call between 8:00 PM and 10:00 PM IST.",
};

export default function ContactPage() {
  return <ContactContent />;
}
