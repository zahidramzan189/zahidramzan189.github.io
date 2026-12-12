import { Download, ExternalLink, FileText, Mail, Upload } from "lucide-react";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CV_DOWNLOAD_NAME, CV_URL, type CvInfo } from "@/lib/cv";
import { PdfPreview } from "@/components/resume/PdfPreview";

export function Resume({ cv, index }: { cv: CvInfo; index?: string }) {
  const isDev = process.env.NODE_ENV !== "production";
  return (
    <Section
      id="resume"
      index={index}
      eyebrow="Résumé"
      title={<>The full picture, <span className="text-gradient">on one page.</span></>}
      description={cv.available ? "Preview my CV below, open it in a new tab, or download the PDF." : "My CV will be available to download here."}
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="card flex flex-col justify-between gap-8 p-7 sm:p-9">
          <div>
            <div className="flex items-center gap-4">
              <div className="relative grid size-14 place-items-center rounded-2xl border border-line bg-[linear-gradient(135deg,rgb(109_139_255/0.22),rgb(34_211_238/0.08))] text-accent">
                <FileText className="size-6" />
                <span className="absolute -bottom-1.5 -right-1.5 rounded-md bg-rose-500 px-1.5 py-0.5 font-mono text-[0.55rem] font-bold text-white">PDF</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{site.name} — Curriculum Vitae</h3>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {cv.available ? (
                    <>
                      <Badge tone="live">Available</Badge>
                      <Badge>{cv.sizeKb} KB</Badge>
                      {cv.pages && <Badge>{cv.pages} {cv.pages === 1 ? "page" : "pages"}</Badge>}
                    </>
                  ) : (
                    <Badge>Coming soon</Badge>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-muted">
              {cv.available
                ? "Education, technical skills, projects and experience in a recruiter-friendly format."
                : "The downloadable PDF hasn't been published yet. In the meantime, you can reach out and I'll send it directly."}
            </p>
          </div>

          <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            {cv.available ? (
              <>
                <LinkButton href={CV_URL} download={CV_DOWNLOAD_NAME}>
                  <Download className="size-4" /> Download CV
                </LinkButton>
                <LinkButton href={CV_URL} newTab variant="secondary">
                  <ExternalLink className="size-4" /> Open in new tab
                </LinkButton>
              </>
            ) : (
              <LinkButton href="#contact" variant="secondary">
                <Mail className="size-4" /> Request my CV
              </LinkButton>
            )}
          </div>

          {isDev && (
            <div className="rounded-xl border border-dashed border-amber-400/50 bg-amber-400/5 p-4 text-sm text-muted">
              <p className="flex items-center gap-2 font-medium text-amber-500">
                <Upload className="size-4" /> Replace CV (dev only)
              </p>
              <p className="mt-1.5">
                Use the <a className="text-fg underline underline-offset-4" href="/admin/cv">CV uploader</a>, run <code className="font-mono text-fg">npm run cv:set -- ./my-cv.pdf</code>, or drop the file at <code className="font-mono text-fg">public/resume/cv.pdf</code>. Commit and redeploy to publish.
              </p>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1}>{cv.available ? <PdfPreview src={CV_URL} /> : <DocumentSkeleton />}</Reveal>
      </div>
    </Section>
  );
}

/** Decorative document card shown while no CV is published (contains no fake content). */
function DocumentSkeleton() {
  return (
    <div className="card relative hidden min-h-[22rem] sm:grid place-items-center overflow-hidden p-8" aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
      <div className="relative w-full max-w-xs rotate-[-3deg] rounded-xl border border-line-strong bg-bg-elev p-6 shadow-2xl">
        <div className="h-3 w-2/3 rounded bg-surface-strong" />
        <div className="mt-2 h-2 w-1/3 rounded bg-surface-strong" />
        <div className="mt-6 space-y-2">
          {[90, 75, 85, 60, 80, 70, 88, 55].map((w, i) => (
            <div key={i} className="h-2 rounded bg-[linear-gradient(90deg,var(--surface-strong),var(--border-strong),var(--surface-strong))] bg-[length:200%_100%] animate-shimmer" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
