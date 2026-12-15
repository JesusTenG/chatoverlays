'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { localizePath } from '@/lib/routing.mjs';
import { useLocale } from './locale-provider';
import { PreviewMedia } from './preview-media';
import { useVideoState } from './video-provider';

const previews = [
  { slug: 'magical-love', name: 'Magical Love' },
  { slug: 'floral-cuteness', name: 'Floral Cuteness' },
  { slug: 'chat-garden', name: 'Chat Garden' },
] as const;

export function HomeStreamRotation() {
  const { locale, t } = useLocale();
  const { reducedMotion, documentVisible } = useVideoState();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const selected = previews[active];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !documentVisible || reducedMotion) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % previews.length), 10_000);
    return () => window.clearInterval(timer);
  }, [visible, documentVisible, reducedMotion, active]);

  return <section ref={section} className="stream-feature wrap" aria-labelledby="stream-feature-title">
    <div className="stream-feature-card">
      <div className="stream-feature-copy">
        <h2 id="stream-feature-title" data-reveal>{t.home.streamFeature}</h2>
        <Link className="button button-outline" href={localizePath(`/overlays/${selected.slug}/`, locale)}>{t.home.streamFeatureLink.replace('{name}', selected.name)}</Link>
      </div>
      <PreviewMedia key={selected.slug} mode="stream" template={{
        ...selected,
        image: '/assets/stream/scene.webp',
        video: '/assets/stream/scene.mp4',
      }}/>
      <div className="stream-preview-choices" role="group" aria-label={t.home.streamFeature}>
        {previews.map((preview, index) => <button key={preview.slug} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{preview.name}</button>)}
      </div>
    </div>
  </section>;
}
