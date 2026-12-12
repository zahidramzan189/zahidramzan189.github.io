import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative isolate grid min-h-[80svh] place-items-center px-6 pt-24 text-center">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_70%)]" aria-hidden="true" />
      <div>
        <p className="font-mono text-sm text-accent-3">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">This page doesn&apos;t exist.</h1>
        <p className="mt-4 text-muted">The link may be broken or the page may have moved.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-5 text-sm font-medium hover:bg-surface-strong">
          <ArrowLeft className="size-4" /> Back home
        </Link>
      </div>
    </div>
  );
}
