#!/usr/bin/env node
/**
 * Replace the published CV.
 *   npm run cv:set -- ./path/to/your-cv.pdf
 * Validates the file is a real PDF (< 10 MB) and copies it to public/resume/cv.pdf.
 */
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("Usage: npm run cv:set -- ./path/to/cv.pdf");
  process.exit(1);
}
const abs = path.resolve(src);
if (!fs.existsSync(abs)) {
  console.error(`File not found: ${abs}`);
  process.exit(1);
}
const buf = fs.readFileSync(abs);
if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") {
  console.error("That file is not a valid PDF.");
  process.exit(1);
}
if (buf.length > 10 * 1024 * 1024) {
  console.error("PDF is larger than 10 MB — please compress it first.");
  process.exit(1);
}
const dest = path.join(process.cwd(), "public", "resume", "cv.pdf");
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(abs, dest);
console.log(`✔ CV saved to public/resume/cv.pdf (${Math.round(buf.length / 1024)} KB). Commit and redeploy to publish.`);
