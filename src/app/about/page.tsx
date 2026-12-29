import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Professional Video Editor & Poster Designer transforming raw content into meaningful, purpose-driven visual experiences.",
};

export default function AboutPage() {
  return <AboutContent />;
}
