/** Indexable paths that are not topics or articles. Home is "/". */
export const STATIC_PATHS = [
  "/",
  "/articles",
  "/resources",
  "/everyday",
  "/offers",
  "/tools",
  "/tools/work-hours",
  "/tools/pay-estimator",
  "/newsletter",
  "/useful-finds",
  "/about",
  "/editorial-policy",
  "/contact",
  "/disclaimer",
  "/disclosure",
  "/privacy",
] as const;

export type StaticPath = (typeof STATIC_PATHS)[number];
