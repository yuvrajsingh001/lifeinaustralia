import { formatAuDateShort, LAST_CHECKED, OWNER } from "@/lib/site";

const items = [
  "Official sources",
  "Not advice",
  `Checked ${formatAuDateShort(LAST_CHECKED)}`,
  `Kept in ${OWNER.location}`,
];

export function TrustStrip() {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold tracking-wide text-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
