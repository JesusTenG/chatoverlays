'use client';

import { useEffect, useState } from 'react';
import config from '@/site.config.json';

export function OutboundRedirect({ slug }: { slug: string }) {
  const [destination, setDestination] = useState(config.creatorUrl);

  useEffect(() => {
    const raw = new URLSearchParams(location.search).get('to');
    if (!raw) return;
    let url: URL;
    try { url = new URL(raw); } catch { return; }
    if (url.protocol !== 'https:' || url.hostname !== 'chatstyle.gg') return;
    if (slug !== 'chatstyle' && url.pathname.replace(/\/$/, '') !== `/template/${slug}`) return;
    setDestination(url.href);
    const timer = window.setTimeout(() => location.replace(url.href), 1200);
    return () => window.clearTimeout(timer);
  }, [slug]);

  return <div className="legal-page"><div className="legal-card"><h1>Weiter zu ChatStyle</h1><p>Du wirst zu ChatStyle weitergeleitet.</p><p><a href={destination}>Jetzt zu ChatStyle</a></p></div></div>;
}
