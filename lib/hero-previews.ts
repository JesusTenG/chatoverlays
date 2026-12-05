import { getBasePreview, getSkins } from './skins';
import { skinDocument } from './skin-document';
import type { Locale } from './i18n';

const selections = [
  ['sleeping-cats', 725],
  ['y2k-media-player', 988],
  ['lofi-windows-93', 1119],
  ['magical-love'],
  ['arcade-pixel', 1068],
  ['daydream'],
  ['retromon-silver'],
  ['sleeping-cats', 776],
  ['lunar-omen'],
  ['kuromi', 682],
  ['microchip-flow', 965],
  ['floral-cuteness', 952],
  ['neo-tokyo', 939],
  ['poker-stack', 818],
] as const;

export function getHeroBackdropSkins() {
  return selections.map(([slug, id]) => id === undefined
    ? getBasePreview(slug)
    : getSkins(slug).find(skin => skin.id === id)).filter(skin => skin !== undefined);
}

export function getHeroPreviewDocuments(locale: Locale) {
  return Object.fromEntries(getHeroBackdropSkins().map(skin => [skin.preview, skinDocument(skin.preview, locale, true)]));
}
