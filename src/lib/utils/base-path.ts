/**
 * Sub-path the site is served from ("" on its own domain, "/Qtonz-website" on GitHub
 * Pages). next/link and next/navigation add it themselves; raw asset URLs (CSS masks,
 * icons, <video>, the static image loader) must go through `withBasePath`.
 */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith("//")) return path;
  return path === BASE_PATH || path.startsWith(`${BASE_PATH}/`) ? path : `${BASE_PATH}${path}`;
}
