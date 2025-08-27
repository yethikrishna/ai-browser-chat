import './globals.css';
import type { ReactNode } from 'react';
import { StackProvider, StackTheme } from '@stackframe/stack';

export const metadata = {
  title: 'AI Browser Chat',
  description: 'Side-drawer browser + AI agent chat',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StackProvider>
          <StackTheme defaultTheme="light">
            {children}
          </StackTheme>
        </StackProvider>
      </body>
    </html>
  );
}