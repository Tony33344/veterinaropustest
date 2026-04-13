import type { ReactNode } from 'react';
import '@/styles/globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body className="flex min-h-screen flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
