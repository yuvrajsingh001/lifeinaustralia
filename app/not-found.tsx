import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20">
      <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">{SITE_NAME}</p>
      <h1 className="mt-3 text-4xl tracking-tight">That page is not in the index.</h1>
      <p className="mt-3 text-muted-foreground">
        Draft articles stay unpublished. If you followed an old link, start again from the topics.
      </p>
      <Link href="/" className="mt-6 inline-block text-sm font-medium text-primary">
        Back to the index
      </Link>
    </div>
  );
}
