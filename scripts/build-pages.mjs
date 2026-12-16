// Builds the public site as static files in ./out for GitHub Pages (or any static host).
//   npm run build:pages
// Environment (all optional):
//   NEXT_PUBLIC_BASE_PATH   sub-path the site is served from, e.g. "/Qtonz-website" ("" for a custom domain)
//   NEXT_PUBLIC_SITE_URL    full public address, used for canonical URLs and the sitemap
// Server-only routes are named `*.server.ts` and are skipped by this build (see next.config.ts).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const env = {
  ...process.env,
  STATIC_EXPORT: "true",
  NODE_ENV: "production",
  // Sample / placeholder records are never published.
  SHOW_PLACEHOLDER_CONTENT: "false",
  NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

fs.rmSync(path.join(root, "out"), { recursive: true, force: true });
const next = path.join(root, "node_modules", "next", "dist", "bin", "next");
const { status } = spawnSync(process.execPath, [next, "build"], { cwd: root, env, stdio: "inherit" });
if (status === 0) {
  const out = path.join(root, "out");
  // GitHub Pages must not run Jekyll, which would drop the _next folder.
  fs.writeFileSync(path.join(out, ".nojekyll"), "");
  console.log(`Flattened ${flattenSegmentFiles(out)} navigation prefetch files.`);
}

/**
 * The export writes each page's prefetch data as nested folders
 * (page/__next.a/b/__PAGE__.txt) but the browser asks for it as one dotted file name
 * (page/__next.a.b.__PAGE__.txt). A Next.js server maps one to the other; a static host
 * cannot, so every nested file also gets a copy under the dotted name.
 */
function flattenSegmentFiles(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      count += flattenSegmentFiles(full);
      continue;
    }
    const walk = (sub, prefix) => {
      for (const e of fs.readdirSync(sub, { withFileTypes: true })) {
        const name = `${prefix}.${e.name}`;
        if (e.isDirectory()) walk(path.join(sub, e.name), name);
        else {
          fs.copyFileSync(path.join(sub, e.name), path.join(dir, name));
          count += 1;
        }
      }
    };
    walk(full, entry.name);
  }
  return count;
}
process.exit(status ?? 1);
