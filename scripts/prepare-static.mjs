// Prepares the project for a static GitHub Pages export (run in CI only).
// Removes server-only routes and strips Cache Components directives,
// which `output: "export"` does not support.
import fs from "node:fs";

for (const p of ["src/app/api", "src/app/admin", "src/app/manifest.ts", "src/app/robots.ts", "src/app/sitemap.ts"]) {
  fs.rmSync(p, { recursive: true, force: true });
}
for (const f of ["src/lib/cv.ts", "src/lib/github.ts", "src/components/layout/Year.tsx"]) {
  let s = fs.readFileSync(f, "utf8");
  s = s
    .replace(/^\s*"use cache";\s*$/gm, "")
    .replace(/^\s*cache(Life|Tag)\([^)]*\);\s*$/gm, "")
    .replace(/^import \{[^}]*\} from "next\/cache";\s*$/gm, "");
  fs.writeFileSync(f, s);
}
fs.writeFileSync("public/.nojekyll", "");
fs.writeFileSync("public/robots.txt", "User-agent: *\nAllow: /\n");
console.log("Prepared for static export");
