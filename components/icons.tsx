import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function ArrowRight({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M20 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function Check({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function Plus({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Minus({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function Bag({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6 7h12l-1 13H7L6 7z" />
      <path d="M9 7V5a3 3 0 016 0v2" />
    </svg>
  );
}

export function Chat({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M21 12a8 8 0 01-8 8H8l-5 3 1.4-4.6A8 8 0 1121 12z" />
    </svg>
  );
}

export function Close({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function WhatsApp({ size, ...p }: P) {
  return (
    <svg width={size ?? 20} height={size ?? 20} viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.34-1.4a9.86 9.86 0 004.7 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2zm5.75 14.06c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.02.08-1.76-.11-.44-.11-1.01-.3-1.74-.62-3.06-1.32-5.06-4.4-5.21-4.6-.15-.2-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.55c.28-.3.61-.38.82-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.75 1.24 1.6 2 1.1.98 2.03 1.29 2.32 1.44.3.15.47.13.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.71.81 2 .96.3.15.5.22.57.34.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

export function Instagram({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Phone({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M5 3h3l2 5-2.5 1.5a12 12 0 006 6L15 13l5 2v3a2 2 0 01-2.2 2A16.5 16.5 0 013 5.2 2 2 0 015 3z" />
    </svg>
  );
}

export function Sparkle({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
      <path d="M18.5 16.5l.7 1.9 1.8.6-1.8.6-.7 1.9-.7-1.9-1.8-.6 1.8-.6.7-1.9z" />
    </svg>
  );
}

export function Leaf({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M4 20c0-8 6-14 16-15 1 10-5 16-13 16H4z" />
      <path d="M4 20c3-5 7-8 12-10" />
    </svg>
  );
}

export function Send({ size, ...p }: P) {
  return (
    <svg {...base(size)} {...p}>
      <path d="M4 12l16-8-6 16-3-6-7-2z" />
    </svg>
  );
}
