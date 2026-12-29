"use client";

import { ReactNode } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Pure GPU-composited CSS 3D card wrapper (zero JS mousemove or spring overhead).
 */
export function Tilt3DCard({
  children,
  className = "",
}: Tilt3DCardProps) {
  return (
    <div
      className={`relative h-full transition-transform duration-300 ease-out md:hover:[transform:perspective(1000px)_rotateX(3deg)_rotateY(-3deg)_translateY(-6px)] ${className}`}
    >
      {children}
    </div>
  );
}
