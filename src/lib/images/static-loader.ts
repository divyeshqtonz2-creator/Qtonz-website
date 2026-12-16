import { withBasePath } from "@/lib/utils/base-path";

/**
 * next/image loader for the static export (GitHub Pages has no image optimizer): serves
 * the already web-sized files in /public as they are, under the site's base path.
 */
export default function staticLoader({ src }: { src: string; width: number; quality?: number }): string {
  return withBasePath(src);
}
