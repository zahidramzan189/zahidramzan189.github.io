"use client";

import { useSyncExternalStore } from "react";
import { ExternalLink, FileText } from "lucide-react";

// Most mobile browsers can't render PDFs inline, so show a tap-to-open card there.
const query = "(min-width: 768px) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function PdfPreview({ src }: { src: string }) {
  const desktop = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

  return (
    <div className="card overflow-hidden p-2">
      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-rose-400/70" />
          <span className="size-2.5 rounded-full bg-amber-400/70" />
          <span className="size-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <p className="truncate font-mono text-xs text-subtle">cv.pdf</p>
        <a href={src} target="_blank" rel="noopener noreferrer" className="text-subtle transition-colors hover:text-fg" aria-label="Open CV in a new tab">
          <ExternalLink className="size-4" />
        </a>
      </div>
      {desktop ? (
        <object data={`${src}#view=FitH&toolbar=0`} type="application/pdf" className="h-[34rem] w-full rounded-b-xl" aria-label="CV preview">
          <Fallback src={src} />
        </object>
      ) : (
        <Fallback src={src} />
      )}
    </div>
  );
}

function Fallback({ src }: { src: string }) {
  return (
    <a href={src} target="_blank" rel="noopener noreferrer" className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-b-xl p-8 text-center text-muted transition-colors hover:text-fg">
      <FileText className="size-10 text-accent" />
      <span className="font-medium text-fg">Tap to view the CV</span>
      <span className="text-sm">Opens the PDF in a new tab</span>
    </a>
  );
}
