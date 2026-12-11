import type { ReactNode } from 'react';
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header>
          <strong>TechOrda</strong>
          <nav aria-label="Основная навигация">
            <Link prefetch={false} href="/stream-catalog">Потоковый каталог</Link>
            <Link prefetch={false} href="/about">О лаборатории</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
