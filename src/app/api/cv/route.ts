import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";

/**
 * DEV-ONLY CV upload: writes the uploaded PDF to public/resume/cv.pdf.
 * Disabled in production (returns 404) because hosted file systems are
 * read-only and an open upload endpoint would be a security risk.
 * To publish: commit the new file and redeploy.
 */
const MAX_BYTES = 10 * 1024 * 1024;

export async function POST(req: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  }
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return NextResponse.json({ ok: false, error: "Invalid origin." }, { status: 403 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ ok: false, error: "No file received." }, { status: 400 });
  if (file.size > MAX_BYTES) return NextResponse.json({ ok: false, error: "File is larger than 10 MB." }, { status: 413 });

  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return NextResponse.json({ ok: false, error: "That file isn't a valid PDF." }, { status: 415 });
  }

  const dir = path.join(process.cwd(), "public", "resume");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, "cv.pdf"), buf);
  revalidateTag("cv", { expire: 0 });
  return NextResponse.json({ ok: true, sizeKb: Math.round(buf.length / 1024) });
}
