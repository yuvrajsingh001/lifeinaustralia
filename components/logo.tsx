import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)}>
      <rect x="1" y="1" width="30" height="30" rx="7" className="fill-primary" />
      <path
        d="M7 22.5h18M9.5 22.5V11h3.2v11.5M19.2 22.5V14.2H22.5V22.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="text-primary-foreground"
        strokeLinecap="square"
      />
    </svg>
  );
}
