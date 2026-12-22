// Where the site is served. The deploy workflow sets both; locally the site stays at the root.
// Moving to the custom domain only needs those two variables removed from the workflow.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://arenaslabs.com.mx";

/** Prefixes a file in public/ with the base path: Next does not do it for plain tags. */
export const asset = (path: string) => `${BASE_PATH}${path}`;
