export default function VoiceMapPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-[hsl(var(--primary))] mb-2">Step 2 of 4</p>
        <h1 className="text-3xl font-bold tracking-tight">Your Voice Map</h1>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">
          A visual fingerprint of your writing style across platforms.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[hsl(var(--border))] p-6">
          <h3 className="font-heading text-lg font-semibold mb-4">Style Dimensions</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Radar chart — coming soon
          </p>
        </div>
        <div className="rounded-xl border border-[hsl(var(--border))] p-6">
          <h3 className="font-heading text-lg font-semibold mb-4">Topic Clusters</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Bubble chart — coming soon
          </p>
        </div>
        <div className="rounded-xl border border-[hsl(var(--border))] p-6">
          <h3 className="font-heading text-lg font-semibold mb-4">Signature Phrases</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Word cloud — coming soon
          </p>
        </div>
        <div className="rounded-xl border border-[hsl(var(--border))] p-6">
          <h3 className="font-heading text-lg font-semibold mb-4">Posting Frequency</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Timeline heatmap — coming soon
          </p>
        </div>
      </div>
    </div>
  );
}
