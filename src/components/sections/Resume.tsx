import { Download, Eye, FileText, Mail, Upload } from "lucide-react";
import { site } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Magnetic } from "@/components/fx/Magnetic";
import { CV_DOWNLOAD_NAME, CV_URL, type CvInfo } from "@/lib/cv";

const glance = [
  { k: "Role", v: site.title },
  { k: "Education", v: "BS Software Engineering · 5th semester" },
  { k: "Deployed apps", v: "MediNet · ShelfScanner · Credit Risk Engine" },
  { k: "Core stack", v: "Python · scikit-learn · XGBoost · FastAPI · Next.js" },
  { k: "Location", v: `${site.location} · remote` },
];

/** CV card: summary on the left, key facts on the right, and two actions — download or view. No embedded preview. */
export function Resume({ cv, index }: { cv: CvInfo; index?: string }) {
  const isDev = process.env.NODE_ENV !== "production";
  return (
    <Section
      id="resume"
      index={index}
      eyebrow="Résumé"
      title={<>The full picture, <span className="text-gradient">on one page.</span></>}
      description={cv.available ? "Download my CV as a PDF, or view it in your browser." : "My CV will be available to download here."}
    >
      <Reveal className="card relative overflow-hidden p-7 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(109_139_255/0.2),transparent)]" aria-hidden="true" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <div className="relative grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-[linear-gradient(135deg,rgb(109_139_255/0.22),rgb(34_211_238/0.08))] text-accent">
                <FileText className="size-6" />
                <span className="absolute -bottom-1.5 -right-1.5 rounded-md bg-rose-500 px-1.5 py-0.5 font-mono text-[0.55rem] font-bold text-white">PDF</span>
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight">{site.name} — CV</h3>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {cv.available ? (
                    <>
                      <Badge tone="live">Available</Badge>
                      <Badge>{cv.sizeKb} KB</Badge>
                      {cv.pages && (
                        <Badge>
                          {cv.pages} {cv.pages === 1 ? "page" : "pages"}
                        </Badge>
                      )}
                    </>
                  ) : (
                    <Badge>Coming soon</Badge>
                  )}
                </div>
              </div>
            </div>
            <p className="mt-6 leading-relaxed text-muted">
              {cv.available
                ? "Education, technical skills and projects on one page, in a format that's easy to scan."
                : "The downloadable PDF hasn't been published yet. In the meantime, you can reach out and I'll send it directly."}
            </p>

            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              {cv.available ? (
                <>
                  <Magnetic>
                    <LinkButton href={CV_URL} download={CV_DOWNLOAD_NAME} size="lg">
                      <Download className="size-4" /> Download CV
                    </LinkButton>
                  </Magnetic>
                  <Magnetic>
                    <LinkButton href={CV_URL} newTab variant="secondary" size="lg">
                      <Eye className="size-4" /> View CV
                    </LinkButton>
                  </Magnetic>
                </>
              ) : (
                <LinkButton href="#contact" variant="secondary">
                  <Mail className="size-4" /> Request my CV
                </LinkButton>
              )}
            </div>
          </div>

          {cv.available && (
            <ul className="min-w-0 space-y-4 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {glance.map((g) => (
                <li key={g.k} className="flex flex-col gap-1 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-subtle">{g.k}</span>
                  <span className="text-fg sm:text-right">{g.v}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {isDev && (
          <div className="relative mt-8 rounded-xl border border-dashed border-amber-400/50 bg-amber-400/5 p-4 text-sm text-muted">
            <p className="flex items-center gap-2 font-medium text-amber-500">
              <Upload className="size-4" /> Replace CV (dev only)
            </p>
            <p className="mt-1.5">
              Use the <a className="text-fg underline underline-offset-4" href="/admin/cv">CV uploader</a>, run <code className="font-mono text-fg">npm run cv:set -- ./my-cv.pdf</code>, or drop the file at{" "}
              <code className="font-mono text-fg">public/resume/cv.pdf</code>. Commit and redeploy to publish.
            </p>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
