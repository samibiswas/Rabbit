import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-5xl font-bold text-[#6D4FC2]">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/" className="rabbit-btn mt-6 text-sm">
        Back to Home
      </Link>
    </div>
  );
}
