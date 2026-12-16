export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-base px-6 text-center">
      <p className="font-mono text-6xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold text-ink">Page not found</h1>
      <p className="max-w-sm text-muted">
        This page doesn't exist — it may have been moved, or the address might be a typo.
      </p>
      <a
        href="/"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-base transition-transform hover:-translate-y-0.5"
      >
        Back to Home
      </a>
    </div>
  );
}
