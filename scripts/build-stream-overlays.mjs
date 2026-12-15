import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const publicDir = path.resolve('public');
const catalog = JSON.parse(await readFile('source/catalog.json', 'utf8'));
const skins = JSON.parse(await readFile('source/skins.json', 'utf8'));
const basePreviews = JSON.parse(await readFile('source/base-previews.json', 'utf8'));
const originals = path.resolve(process.argv[2] ?? '../../chatstyle/templates');
const output = path.join(publicDir, 'assets/stream/chat');
const originalNames = new Map((await readdir(originals))
  .filter(name => name.endsWith('.txt'))
  .map(name => [name.slice(0, -4).replace(/[^a-z0-9]/gi, '').toLowerCase(), name]));
const aliases = {
  'lightning-flow': 'lighning flow.txt',
  'manhunt-2026': 'manhunt.txt',
  'medieval-announcement': 'medieval announcment.txt',
  'y2k-media-player': 'y2kmediaplaqyer.txt',
  zuluxxman: 'zuluxxmasn.txt',
};

function bubble(source) {
  const start = source.search(/<div\b[^>]*class="cs-bubble(?:\s|")/i);
  if (start < 0) throw new Error('Missing bubble markup');
  let depth = 0;
  for (const match of source.slice(start).matchAll(/<\/?div\b[^>]*>/gi)) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) {
      const end = start + match.index + match[0].length;
      return { markup: source.slice(start, end), end };
    }
  }
  throw new Error('Unclosed bubble markup');
}

await mkdir(output, { recursive: true });
const streamTemplates = [];
for (const { slug, name } of catalog) {
  const original = aliases[slug] ?? originalNames.get(slug.replaceAll('-', ''));
  const usesWrapper = slug === 'whatschat-lofi';
  const originalPath = usesWrapper
    ? path.resolve(originals, '../chatstyle-live-dev/whatschatlofi.css')
    : original && path.join(originals, original);
  const base = basePreviews[slug];
  const sample = !base && skins[slug]?.skins[0];
  if (!base && !originalPath && !sample) {
    await rm(path.join(output, slug + '.html'), { force: true });
    console.log(slug, 'uses its official preview video');
    continue;
  }
  const referencePath = base?.preview ?? sample?.preview;
  const reference = referencePath && await readFile(path.join(publicDir, referencePath), 'utf8');
  const referenceBubble = reference ? bubble(reference).markup.split('>')[0] : '';
  // Skin exports provide local font assets and visibility hints for original sources.
  // The original template markup and CSS take priority over skin styling.
  const sampleDocument = sample && await readFile(path.join(publicDir, sample.preview), 'utf8');
  const visibility = referenceBubble || (sampleDocument ? bubble(sampleDocument).markup.split('>')[0] : '');
  const showAvatar = /--cs-avatar-show:\s*1\b/.test(visibility) && !/\bcs-avatar-hidden\b/.test(visibility) || slug === 'chromatic-flow';
  const avatarPosition = referenceBubble.match(/\bcs-avatar-position-([\w-]+)/)?.[1] ?? 'left';
  const links = [...(reference?.matchAll(/<link rel="stylesheet" href="[^"]+">/g) ?? [])].map(match => match[0]).join('');
  const fontFaces = [...((reference || sampleDocument || '').matchAll(/@font-face\s*\{[^}]+\}/g))].map(match => match[0]).join('\n');
  let markup, css;
  if (originalPath && !base) {
    const source = await readFile(originalPath, 'utf8');
    const parsed = bubble(source);
    markup = parsed.markup;
    css = fontFaces + '\n' + source.slice(parsed.end);
  } else {
    if (!reference) throw new Error(`No preview source for ${slug}`);
    markup = bubble(reference).markup
      .replace(/<img[^>]+src="\/assets\/skins\/shared\/sample-profile\.webp"[^>]*>/g, '')
      .replace(/<img[^>]+src="data:image\/svg\+xml,[^"]*%239146ff[^"]*"[^>]*>/g, '')
      .replaceAll('JesusTenG', '{{username}}')
      .replace(base?.sampleText ?? skins[slug].sampleText, '{{message}}');
    css = [...reference.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(match =>
      match[1].split('html,body{margin:0;width:100%;height:100%;overflow:hidden;background:transparent}')[0]).join('\n');
  }
  const badgesHidden = /\bcs-badges-hidden\b|--cs-badges-show:\s*0\b/.test(referenceBubble);
  const framework = links || '<link rel="stylesheet" href="/assets/skins/shared/cad414f221929ba99d52.css"><link rel="stylesheet" href="/assets/skins/shared/238d0b760d93ce311d0c.css">';
  await writeFile(path.join(output, slug + '.html'), `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data: https://cdn.chatstyle.gg; base-uri 'none'; form-action 'none'">
<title>${name}</title>${framework}
<style>${css}</style><link rel="stylesheet" href="/assets/stream/chat.css">
<body><main id="stream-chat" class="cs-chat cs-chat--bottom-up" data-template="${slug}" data-avatar="${showAvatar ? avatarPosition : 'hidden'}"${badgesHidden ? ' data-badges-hidden' : ''}></main>
<template id="bubble">${markup}</template><script src="/assets/stream/chat.js" defer></script></body></html>`);
  streamTemplates.push(slug);
  console.log(slug, originalPath && !base ? originalPath : referencePath);
}
await writeFile('source/stream-templates.json', JSON.stringify(streamTemplates, null, 2) + '\n');
