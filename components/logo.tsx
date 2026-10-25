import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function Mark({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  const { ocean, paper, wattle } = BRAND.colors;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-10 shrink-0", className)}>
      <rect width="64" height="64" rx="15" fill={inverse ? paper : ocean} />
      <path d="M16 49V29a16 16 0 0 1 32 0v20" fill="none" stroke={inverse ? ocean : paper} strokeWidth="3.5" />
      <circle cx="32" cy="27" r="6" fill={wattle} />
      <path d="M16 39h32" fill="none" stroke={inverse ? ocean : paper} strokeWidth="3" />
      <path d="M30 40h4l6 12H24Z" fill={inverse ? ocean : wattle} />
    </svg>
  );
}

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="brand-logo">
      <Mark inverse={inverse} />
      <span><span className="brand-wordmark">{BRAND.name}</span></span>
    </span>
  );
}
