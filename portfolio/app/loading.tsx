export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />
      <p className="font-mono text-xs uppercase tracking-widest text-muted">
        Loading
      </p>
    </div>
  );
}
