export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-start gap-5">
      <h1 className="heading">This page doesn&apos;t exist</h1>
      <p>The site has changed, so an old link may no longer work.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" className="btn bg-petrol text-white">Go to the home page</a>
    </main>
  );
}
