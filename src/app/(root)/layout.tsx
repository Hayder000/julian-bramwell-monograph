import type { Metadata, Viewport } from 'next';
import '../globals.css';

export const metadata: Metadata = {
  title: 'Julian Bramwell | Monograph Index',
  description:
    'Redirecting to the English monograph of Julian Bramwell, Architect, Exhibition Designer and Cultural Strategist.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F4F1EA',
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
