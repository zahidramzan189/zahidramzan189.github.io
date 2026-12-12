import fs from "node:fs";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";

/** Public URL of the CV. Replace the file at public/resume/cv.pdf to update it. */
export const CV_URL = "/resume/cv.pdf";
export const CV_DOWNLOAD_NAME = "Zahid-Ramzan-CV.pdf";
export const CV_FILE = path.join(process.cwd(), "public", "resume", "cv.pdf");

export type CvInfo = { available: false } | { available: true; sizeKb: number; pages?: number };

/**
 * Reads the CV from disk at build time (cached; tag "cv"). Because the file
 * ships with the build, this reflects exactly what visitors can download.
 * The dev uploader calls revalidateTag("cv") after replacing the file.
 */
export async function getCvInfo(): Promise<CvInfo> {
  "use cache";
  cacheLife("max");
  cacheTag("cv");
  try {
    const buf = fs.readFileSync(CV_FILE);
    if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") return { available: false };
    // Rough page count: count "/Type /Page" objects (not "/Pages").
    const text = buf.toString("latin1");
    const pages = (text.match(/\/Type\s*\/Page(?!s)/g) || []).length || undefined;
    return { available: true, sizeKb: Math.max(1, Math.round(buf.length / 1024)), pages };
  } catch {
    return { available: false };
  }
}
