/**
 * The instant a deployment uses for `publishAt`.
 * Cached with the build so prerendering is allowed. The 06:00 Brisbane deploy
 * hook starts a new build, which is how a scheduled article becomes public.
 */
export async function publishingInstant(): Promise<Date> {
  "use cache";
  return new Date();
}
