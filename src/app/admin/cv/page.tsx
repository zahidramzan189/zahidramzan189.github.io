import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvUploader } from "./CvUploader";
import { getCvInfo, CV_URL } from "@/lib/cv";

export const metadata: Metadata = { title: "Replace CV", robots: { index: false, follow: false } };

/** Development-only page for replacing the CV. Returns 404 in production. */
export default async function CvAdminPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const cv = await getCvInfo();
  return (
    <div className="container-page max-w-2xl pb-24 pt-36">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber-500">Development tool</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Replace your CV</h1>
      <p className="mt-3 text-muted">
        Upload a PDF to save it as <code className="font-mono text-fg">public/resume/cv.pdf</code>. The Résumé section, the hero button and the navbar link update automatically. Commit the file and redeploy to publish it.
      </p>
      <div className="mt-8">
        <CvUploader current={cv.available ? { url: CV_URL, sizeKb: cv.sizeKb } : null} />
      </div>
    </div>
  );
}
