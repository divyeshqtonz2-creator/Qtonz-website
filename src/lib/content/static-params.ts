/**
 * Slugs to pre-render for a detail route. A static export refuses a dynamic route with no
 * pages at all, so an empty collection yields one reserved slug that matches no record
 * and therefore renders the 404 page.
 */
export function slugParams(items: Array<{ slug: string }>): Array<{ slug: string }> {
  return items.length ? items.map(({ slug }) => ({ slug })) : [{ slug: "-" }];
}
