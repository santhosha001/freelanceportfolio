"use client";

import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function HeroMediaShowcase() {
  const { imageUrl, imageAlt } = SITE_CONFIG.heroMedia;

  return (
    <div
      className="relative w-full group"
    >

      <Tilt3DCard maxTilt={4} className="rounded-2xl">
        <div className="relative overflow-hidden rounded-2xl glass-amber-card">
          <div className="relative aspect-video w-full overflow-hidden flex items-center justify-center">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={imageAlt}
                fill
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <ImageIcon className="h-10 w-10 text-ink mb-2" />
                <p className="text-sm text-ink/80">16:9 Image Slot</p>
              </div>
            )}
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
}
