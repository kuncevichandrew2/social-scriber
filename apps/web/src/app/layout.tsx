import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SocialScribe — Write in Your Voice',
  description:
    'AI-powered social media post generation that captures your unique writing style.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
