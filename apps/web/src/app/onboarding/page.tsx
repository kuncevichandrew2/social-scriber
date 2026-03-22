'use client';

import { ConnectCard } from '@/components/connect-card';

const platforms = [
  {
    name: 'LinkedIn' as const,
    description: 'Connect your professional profile and posts',
    icon: 'linkedin',
  },
  {
    name: 'Twitter' as const,
    description: 'Import your tweets and threads',
    icon: 'twitter',
  },
  {
    name: 'Telegram' as const,
    description: 'Pull messages from your channels',
    icon: 'telegram',
  },
];

export default function OnboardingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-[hsl(var(--primary))] mb-2">Step 1 of 4</p>
          <h1 className="text-4xl font-bold tracking-tight">Connect Your Accounts</h1>
          <p className="mt-4 text-[hsl(var(--muted-foreground))]">
            Link at least one social platform so we can analyse your writing style.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {platforms.map((platform) => (
            <ConnectCard key={platform.name} {...platform} />
          ))}
        </div>
      </div>
    </main>
  );
}
