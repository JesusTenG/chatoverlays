import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getMessages, type Locale } from './i18n';

const sharedStyles = new Map<string, string>();
const sampleAvatarPath = '/assets/skins/shared/sample-profile.webp';
const sampleAvatar = `data:image/webp;base64,${readFileSync(join(process.cwd(), 'public', sampleAvatarPath)).toString('base64')}`;

// Embed the bundled skin document so a hosting rewrite cannot load a site page inside the frame.
export function skinDocument(preview: string, locale: Locale, hero = false) {
  const original = readFileSync(join(process.cwd(), 'public', preview), 'utf8');
  const localized = original.replace('<html lang="de">', '<html lang="' + locale + '">')
    .replaceAll(getMessages('de').ui.sampleText, getMessages(locale).ui.sampleText)
    .replaceAll(`src="${sampleAvatarPath}"`, `src="${sampleAvatar}"`)
    .replace(/<link rel="stylesheet" href="(\/assets\/skins\/shared\/[a-f0-9]+\.css)">/g, (_, href: string) => {
      let css = sharedStyles.get(href);
      if (css === undefined) {
        css = readFileSync(join(process.cwd(), 'public', href), 'utf8');
        sharedStyles.set(href, css);
      }
      return `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
    });
  if (!hero) return localized;
  return localized.replace('</head>', `<style>
      .skin-content { padding: 12px; zoom: .5; zoom: tan(atan2(100vw, 385px)); }
      @media (prefers-reduced-motion: no-preference) {
        .skin-content .cs-bubble { animation: hero-skin-reveal .85s .38s cubic-bezier(.16,1,.3,1) both !important; }
      }
      @keyframes hero-skin-reveal {
        from { opacity: .25; translate: 0 14px; scale: .92; }
        to { opacity: 1; translate: 0 0; scale: 1; }
      }
    </style></head>`);
}
