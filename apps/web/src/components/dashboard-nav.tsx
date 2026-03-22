'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard/voice-map', label: 'Voice Map' },
  { href: '/dashboard/style-profile', label: 'Style Profile' },
  { href: '/dashboard/generate', label: 'Generate' },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="w-64 border-r border-[hsl(var(--border))] p-6 flex flex-col">
      <Link href="/" className="font-heading text-xl font-bold mb-8">
        Social<span className="text-[hsl(var(--primary))]">Scribe</span>
      </Link>
      <ul className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]'
                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]'
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
