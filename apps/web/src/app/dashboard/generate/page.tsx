'use client';

export default function GeneratePage() {
  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-[hsl(var(--primary))] mb-2">Step 4 of 4</p>
        <h1 className="text-3xl font-bold tracking-tight">Generate a Post</h1>
        <p className="mt-2 text-[hsl(var(--muted-foreground))]">
          Paste your notes, pick a platform, and get a publish-ready draft in your voice.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="rounded-xl border border-[hsl(var(--border))] p-6">
            <h3 className="font-heading text-lg font-semibold mb-3">Notes</h3>
            <textarea
              className="w-full h-48 bg-transparent border border-[hsl(var(--border))] rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
              placeholder="Paste your rough notes, bullet points, or an article URL..."
            />
          </div>
          <div className="flex gap-3">
            <select className="flex-1 rounded-lg border border-[hsl(var(--border))] bg-transparent px-3 py-2 text-sm">
              <option value="linkedin">LinkedIn</option>
              <option value="twitter">X (Twitter)</option>
              <option value="telegram">Telegram</option>
            </select>
            <button className="rounded-lg bg-[hsl(var(--primary))] px-6 py-2 text-sm font-semibold text-[hsl(var(--primary-foreground))] hover:opacity-90 transition-opacity">
              Generate
            </button>
          </div>
        </div>
        <div className="rounded-xl border border-[hsl(var(--border))] p-6">
          <h3 className="font-heading text-lg font-semibold mb-3">Post Preview</h3>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Your generated post will stream here...
          </p>
        </div>
      </div>
    </div>
  );
}
