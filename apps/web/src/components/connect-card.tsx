'use client';

import { useState } from 'react';

interface ConnectCardProps {
  name: 'LinkedIn' | 'Twitter' | 'Telegram';
  description: string;
  icon: string;
}

export function ConnectCard({ name, description }: ConnectCardProps) {
  const [connected, setConnected] = useState(false);

  const handleConnect = () => {
    // TODO: Trigger OAuth flow for the platform
    setConnected(true);
  };

  return (
    <div className="rounded-xl border border-[hsl(var(--border))] p-6 flex flex-col items-center text-center hover:border-[hsl(var(--primary))] transition-colors">
      <div className="w-12 h-12 rounded-full bg-[hsl(var(--muted))] flex items-center justify-center mb-4">
        <span className="text-lg font-bold">{name[0]}</span>
      </div>
      <h3 className="font-heading text-lg font-semibold">{name}</h3>
      <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">{description}</p>
      <button
        onClick={handleConnect}
        disabled={connected}
        className={`mt-6 w-full rounded-lg px-4 py-2 text-sm font-medium transition-opacity ${
          connected
            ? 'bg-green-600 text-white cursor-default'
            : 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:opacity-90'
        }`}
      >
        {connected ? 'Connected' : `Connect ${name}`}
      </button>
    </div>
  );
}
