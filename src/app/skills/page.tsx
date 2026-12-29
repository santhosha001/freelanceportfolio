import type { Metadata } from "next";
import { SkillsContent } from "@/components/SkillsContent";

export const metadata: Metadata = {
  title: "Skills & Expertise",
  description:
    "Video editing, visual storytelling, motion graphics, cinematic color grading, poster design, and creator content strategy.",
};

export default function SkillsPage() {
  return <SkillsContent />;
}
