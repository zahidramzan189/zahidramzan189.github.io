"use client";

import { useRef, useState, type DragEvent } from "react";
import { CircleAlert, CircleCheck, FileText, LoaderCircle, Upload } from "lucide-react";
import { cn } from "@/lib/utils";

export function CvUploader({ current }: { current: { url: string; sizeKb: number } | null }) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const [state, setState] = useState<{ kind: "idle" } | { kind: "busy" } | { kind: "ok"; sizeKb: number } | { kind: "err"; msg: string }>({ kind: "idle" });

  async function upload(file: File | undefined) {
    if (!file) return;
    if (file.type && file.type !== "application/pdf") return setState({ kind: "err", msg: "Please choose a PDF file." });
    setState({ kind: "busy" });
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/cv", { method: "POST", body: fd }).catch(() => null);
    const json = (await res?.json().catch(() => null)) as { ok?: boolean; error?: string; sizeKb?: number } | null;
    if (res?.ok && json?.ok) setState({ kind: "ok", sizeKb: json.sizeKb ?? 0 });
    else setState({ kind: "err", msg: json?.error || "Upload failed." });
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDrag(false);
    upload(e.dataTransfer.files?.[0]);
  }

  return (
    <div className="space-y-4">
      {current && (
        <a href={current.url} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-3 p-4 hover:border-line-strong">
          <FileText className="size-5 text-accent" />
          <span className="flex-1 text-sm">Current CV · {current.sizeKb} KB</span>
          <span className="text-sm text-muted">Open</span>
        </a>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        className={cn("card grid place-items-center gap-3 border-dashed p-10 text-center transition-colors", drag && "border-accent bg-surface-strong")}
      >
        <Upload className="size-8 text-accent" />
        <p className="font-medium">Drag your CV here</p>
        <p className="text-sm text-muted">PDF only, up to 10 MB</p>
        <button type="button" onClick={() => input.current?.click()} className="mt-2 inline-flex h-10 items-center rounded-full border border-line-strong bg-surface px-4 text-sm hover:bg-surface-strong">
          Choose file
        </button>
        <input ref={input} type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} aria-label="Choose CV PDF" />
      </div>
      <div aria-live="polite" className="min-h-6 text-sm">
        {state.kind === "busy" && (
          <p className="flex items-center gap-2 text-muted">
            <LoaderCircle className="size-4 animate-spin" /> Uploading…
          </p>
        )}
        {state.kind === "ok" && (
          <p className="flex items-center gap-2 text-emerald-500">
            <CircleCheck className="size-4" /> Saved ({state.sizeKb} KB). Reload the home page to see it.
          </p>
        )}
        {state.kind === "err" && (
          <p className="flex items-center gap-2 text-rose-400">
            <CircleAlert className="size-4" /> {state.msg}
          </p>
        )}
      </div>
    </div>
  );
}
