export function canonicalUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = "";
  const path = url.pathname.replace(/\/$/, "") || "/";
  return `${url.origin}${path}${url.search}`;
}
