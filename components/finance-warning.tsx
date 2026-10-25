import { FINANCE_WARNING_BODY, FINANCE_WARNING_TITLE } from "@/lib/site";

export function FinanceWarning() {
  return (
    <aside
      role="note"
      aria-labelledby="finance-warning-title"
      className="rounded-2xl border border-referral/40 bg-[oklch(0.95_0.028_78)] px-5 py-4 text-foreground dark:bg-[oklch(0.29_0.03_65)]"
    >
      <h2 id="finance-warning-title" className="font-heading text-xl tracking-tight">
        {FINANCE_WARNING_TITLE}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed md:text-base">{FINANCE_WARNING_BODY}</p>
    </aside>
  );
}
