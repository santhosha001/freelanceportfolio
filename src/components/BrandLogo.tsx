import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const boxSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  if (SITE_CONFIG.logoUrl) {
    return (
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-signal/70 bg-panel `}
      >
        <Image
          src={SITE_CONFIG.logoUrl}
          alt=""
          width={80}
          height={80}
          className="h-full w-full object-cover object-top"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative flex ${boxSize} shrink-0 items-center justify-center rounded-xl btn-amber font-display font-bold tracking-tight`}
    >
      <span className={size === "sm" ? "text-xs" : "text-sm"}>SE</span>
    </span>
  );
}
