import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/next';
import { LocaleProvider } from './locale-provider';
import { Footer } from './site-chrome';
import { Header } from './navigation';
import { VideoProvider } from './video-provider';
import { RevealEffects } from './reveal-effects';
import { getMessages, type Locale } from '@/lib/i18n';
import config from '@/site.config.json';
import '@/app/tokens.css';
import '@/app/globals.css';
import '@/app/guides.css';
import '@/app/surfaces.css';

export const siteMetadata: Metadata = { metadataBase: new URL(config.origin), icons: { icon: '/assets/favicon.svg' }, robots: { index: config.indexable, follow: true } };
export const siteViewport: Viewport = { themeColor: '#f6f0e6' };

const browserLocaleScript = `(() => {
  let preferred;
  try { preferred = localStorage.getItem('chatoverlays-locale'); } catch {}
  if (!['en', 'de', 'es'].includes(preferred)) {
    preferred = (navigator.languages || [navigator.language]).map(language => language.toLowerCase().split('-')[0]).find(language => ['en', 'de', 'es'].includes(language)) || 'en';
  }
  if (preferred !== 'en') location.replace('/' + preferred + location.pathname + location.search + location.hash);
})();`;

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const messages = getMessages(locale);
  return <html lang={locale}><head><link rel="preload" href="/assets/fonts/fraunces-800.ttf" as="font" type="font/ttf" crossOrigin="anonymous"/>{locale === 'en' && <script dangerouslySetInnerHTML={{ __html: browserLocaleScript }}/>}</head><body>
    <LocaleProvider locale={locale} messages={messages}><VideoProvider><a className="skip-link" href="#main">{messages.ui.skip}</a><Header/><main id="main">{children}</main><Footer/><RevealEffects/></VideoProvider></LocaleProvider>
    <Analytics />
  </body></html>;
}
