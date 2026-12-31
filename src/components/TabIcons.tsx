/** Solid tab bar icons in the iOS style, drawn for this site. */
import type { ReactNode } from "react";

interface IconProps {
  className?: string;
}

function Glyph({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M10.9 2.9a1.7 1.7 0 0 1 2.2 0l8.5 7.3c.8.7.3 2-.7 2h-1.4v6.9c0 1-.8 1.9-1.9 1.9h-3.1v-5.2c0-.6-.4-1-1-1h-3c-.6 0-1 .4-1 1V21H6.4c-1 0-1.9-.8-1.9-1.9v-6.9H3.1c-1 0-1.5-1.3-.7-2l8.5-7.3Z" />
    </Glyph>
  );
}

export function PersonIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="7.3" r="4.6" />
      <path d="M12 13.6c-4.9 0-8.7 2.4-8.7 5.5 0 1.1.8 1.9 1.9 1.9h13.6c1.1 0 1.9-.8 1.9-1.9 0-3.1-3.8-5.5-8.7-5.5Z" />
    </Glyph>
  );
}

export function ScissorsIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path
        fillRule="evenodd"
        d="M6 2.5a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Zm0 2.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM6 14.1a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Zm0 2.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        d="M8.7 8.2 20.5 18.8M8.7 15.8 20.5 5.2"
      />
    </Glyph>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path
        fillRule="evenodd"
        d="M5.5 4h13A3.5 3.5 0 0 1 22 7.5v9a3.5 3.5 0 0 1-3.5 3.5h-13A3.5 3.5 0 0 1 2 16.5v-9A3.5 3.5 0 0 1 5.5 4Zm4.3 4.9v6.2c0 .7.7 1.1 1.3.8l5-3.1c.6-.3.6-1.2 0-1.5l-5-3.2c-.6-.3-1.3.1-1.3.8Z"
      />
    </Glyph>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M2.7 5.5C3.3 4.9 4.1 4.5 5 4.5h14c.9 0 1.7.4 2.3 1l-8.5 7a1.3 1.3 0 0 1-1.6 0l-8.5-7Z" />
      <path d="M2 7.3l8.1 6.7c1.1.9 2.7.9 3.8 0L22 7.3v9.2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7.3Z" />
    </Glyph>
  );
}
