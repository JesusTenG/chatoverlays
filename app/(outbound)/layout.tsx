import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import '@/app/tokens.css';
import '@/app/globals.css';

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="de"><body><main className="wrap">{children}</main><Analytics/></body></html>;
}
