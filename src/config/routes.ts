/**
 * Routes that exist today. Links to anything else use the "in build" behaviour
 * (see RouteLink) instead of navigating to a missing page. Add a route here when its
 * page ships; dynamic pages are listed as prefixes ending in "/".
 */
export const BUILT_ROUTES: readonly string[] = ["/", "/design-system"];

export function isRouteBuilt(href: string): boolean {
  if (href.startsWith("#")) return true;
  const path = href.split(/[?#]/)[0] ?? href;
  return BUILT_ROUTES.some((r) => (r.length > 1 && r.endsWith("/") ? path.startsWith(r) : r === path));
}
