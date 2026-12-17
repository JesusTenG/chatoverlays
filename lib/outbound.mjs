/** Keep attribution at ChatStyle and count outbound visits by template path. */
export function chatStyleOutboundPath(href) {
  const destination = new URL(href);
  if (destination.protocol !== 'https:' || destination.hostname !== 'chatstyle.gg') return href;
  if (!destination.searchParams.has('utm_source')) destination.searchParams.set('utm_source', 'chatoverlays');
  if (!destination.searchParams.has('utm_medium')) destination.searchParams.set('utm_medium', 'referral');
  if (!destination.searchParams.has('utm_campaign')) destination.searchParams.set('utm_campaign', 'jesusteng-gallery');
  const slug = destination.pathname.match(/^\/template\/([a-z0-9-]+)\/?$/)?.[1] ?? 'chatstyle';
  return `/out/${slug}/?to=${encodeURIComponent(destination.href)}`;
}
