import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
          Social<span className="text-[hsl(var(--primary))]">Scribe</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-[hsl(var(--muted-foreground))]">
          Connect your social accounts, analyse your unique voice, and generate publish-ready posts
          that sound like you.
        </p>
        <div className="mt-10">
          <Link
            href="/onboarding"
            className="rounded-lg bg-[hsl(var(--primary))] px-8 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] shadow-sm hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>
      </div>
    </main>
  );
}
