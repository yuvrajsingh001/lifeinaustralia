/** Shared identity for the website, social assets and newsletter. */
export const BRAND = {
  name: "Life in Australia",
  promise: "Find your feet. Make a life.",
  newsletter: "The Life Letter",
  colors: {
    ocean: "#2144D8",
    wattle: "#FFE44D",
    paper: "#FFFFFF",
    ink: "#152443",
    clay: "#FF674F",
    seafoam: "#EFEDFF",
  },
} as const;

/** Use a public hosted signup page; subscribers are collected by that provider. */
export function newsletterSignupUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_NEWSLETTER_SIGNUP_URL?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
