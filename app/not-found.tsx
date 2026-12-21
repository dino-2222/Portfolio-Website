import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <span className="section-eyebrow">404</span>
      <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Back to Portfolio
      </Link>
    </div>
  );
}
