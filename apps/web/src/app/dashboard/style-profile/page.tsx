export default function StyleProfilePage() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-[hsl(var(--primary))] mb-2">Step 3 of 4</p>
        <h1 className="text-3xl font-bold tracking-tight">Style Profile</h1>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">
          Your signature posts and writing style summary.
        </p>
      </div>
      <div className="mb-8 rounded-xl border border-[hsl(var(--border))] p-6">
        <h3 className="font-heading text-lg font-semibold mb-3">Style Summary</h3>
        <p className="text-[hsl(var(--muted-foreground))] italic">
          Connect your accounts and run analysis to generate your style summary.
        </p>
      </div>
      <div>
        <h3 className="font-heading text-lg font-semibold mb-4">Signature Posts</h3>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Exemplar cards will appear here after analysis.
        </p>
      </div>
    </div>
  );
}
