import Link from "next/link";
import { Gamepad2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <div className="absolute inset-0 grid-bg" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/15 text-primary">
          <Gamepad2 className="h-10 w-10" />
        </div>
        <h1 className="font-heading text-6xl font-bold text-white">404</h1>
        <p className="max-w-sm text-muted">
          This level hasn&apos;t been built yet. The page you&apos;re looking
          for doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
