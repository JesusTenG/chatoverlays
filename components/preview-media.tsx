'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import Link from 'next/link';
import { useLocale } from './locale-provider';
import { localizePath } from '@/lib/routing.mjs';
import type { Template } from '@/lib/catalog';
import { useVideoState } from './video-provider';
import { ChatStyleLogo } from './site-chrome';
import { useStreamChatDocument } from './stream-chat-document';
import { chatStyleOutboundPath } from '@/lib/outbound.mjs';

export function PreviewMedia({ template, mode, active = true, externalUrl }: { template: Pick<Template, 'slug' | 'name' | 'image' | 'video'>; mode: 'hero' | 'hover' | 'detail' | 'stream'; active?: boolean; externalUrl?: string }) {
  const { locale, t } = useLocale();
  const { reducedMotion, documentVisible } = useVideoState();
  const mediaRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const chatRef = useRef<HTMLIFrameElement>(null);
  const lensVideoRef = useRef<HTMLVideoElement>(null);
  const lensChatRef = useRef<HTMLIFrameElement>(null);
  const [magnifying, setMagnifying] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const wantsPlayback = active && inView && documentVisible && !failed && !reducedMotion &&
    (mode !== 'hover' || hovered || focused);

  useEffect(() => {
    const media = mediaRef.current!;
    const container = media.closest('.hero-tile,.template-card') ?? media;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .12 });
    const enter = (event: Event) => { if ((event as PointerEvent).pointerType !== 'touch') setHovered(true); };
    const leave = () => setHovered(false);
    const focusIn = () => setFocused(true);
    const focusOut = (event: Event) => { if (!container.contains((event as FocusEvent).relatedTarget as Node | null)) setFocused(false); };
    observer.observe(container);
    container.addEventListener('pointerenter', enter);
    container.addEventListener('pointerleave', leave);
    container.addEventListener('focusin', focusIn);
    container.addEventListener('focusout', focusOut);
    return () => { observer.disconnect(); container.removeEventListener('pointerenter', enter); container.removeEventListener('pointerleave', leave); container.removeEventListener('focusin', focusIn); container.removeEventListener('focusout', focusOut); };
  }, [mode]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !template.video) return;
    let cancelled = false;
    if (wantsPlayback) {
      if (video.getAttribute('src') !== template.video) video.src = template.video;
      video.muted = true;
      void video.play().then(() => { if (cancelled) return; setPlaying(true); }).catch(() => { if (!cancelled) setPlaying(false); });
    } else { video.pause(); setPlaying(false); }
    return () => { cancelled = true; video.pause(); };
  }, [wantsPlayback, template.video]);

  const className = mode === 'hero' ? 'hero-media' : mode === 'detail' ? 'detail-media' : mode === 'stream' ? 'stream-media' : 'card-media';
  const sizes = mode === 'hero' ? '(max-width: 680px) 47vw, 23vw' : mode === 'detail' ? '(max-width: 680px) 100vw, 50vw' : '(max-width: 680px) 100vw, (max-width: 900px) 50vw, 33vw';
  const responsiveImage = mode === 'hover' || mode === 'detail';
  const streamChatDocument = useStreamChatDocument(template.slug, locale, false, mode === 'stream');
  const syncLensVideo = () => {
    const source = videoRef.current;
    const lens = lensVideoRef.current;
    if (!source || !lens || !lens.readyState) return;
    if (Math.abs(lens.currentTime - source.currentTime) > .12) lens.currentTime = source.currentTime;
    if (source.paused) lens.pause();
    else if (lens.paused) void lens.play().catch(() => {});
  };
  const syncChat = mode === 'stream' ? () => {
    const message = { type: 'stream-preview-time', time: videoRef.current?.currentTime ?? 0 };
    chatRef.current?.contentWindow?.postMessage(message, window.location.origin);
    lensChatRef.current?.contentWindow?.postMessage(message, window.location.origin);
    syncLensVideo();
  } : undefined;
  const moveLens = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const media = event.currentTarget;
    const rect = media.getBoundingClientRect();
    media.style.setProperty('--lens-x', `${event.clientX - rect.left - media.clientLeft}px`);
    media.style.setProperty('--lens-y', `${event.clientY - rect.top - media.clientTop}px`);
    if (!magnifying) setMagnifying(true);
  };
  const media = <>
    <img src={template.image} srcSet={responsiveImage ? `${template.image.replace('.webp', '.360.webp')} 360w, ${template.image.replace('.webp', '.720.webp')} 720w, ${template.image} 1080w` : undefined} sizes={responsiveImage ? sizes : undefined} alt={`${template.name} – ${t.ui.overlay}`} width={mode === 'stream' ? 1280 : 1080} height={mode === 'stream' ? 720 : 1080} loading={mode === 'hover' || mode === 'stream' ? 'lazy' : 'eager'} decoding="async" fetchPriority={mode === 'detail' || mode === 'hero' && template.slug === 'neo-tokyo' ? 'high' : 'auto'}/>
    <video ref={videoRef} className="inline-video" data-inline-video={mode} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onTimeUpdate={syncChat} onPause={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false); }}/>
  </>;
  const mediaClass = `${className}${playing ? ' is-playing' : ''}`;
  if (mode === 'stream') return <div ref={node => { mediaRef.current = node; }} className={mediaClass}
    onPointerEnter={moveLens} onPointerMove={moveLens} onPointerLeave={() => setMagnifying(false)} onPointerCancel={() => setMagnifying(false)}>
    {media}
    <iframe ref={chatRef} srcDoc={streamChatDocument} title={template.name} loading="lazy"
      tabIndex={-1} aria-hidden="true" onLoad={syncChat}/>
    <span className="stream-lens-hint">{t.ui.streamZoomHint}</span>
    {magnifying && documentVisible && <div className="stream-lens" aria-hidden="true">
      <div className="stream-lens-window">
        <div className="stream-lens-zoom">
          <img src={template.image} alt=""/>
          {playing && <video ref={lensVideoRef} src={template.video} muted loop playsInline
            tabIndex={-1} onLoadedData={syncLensVideo}/>}
          <iframe ref={lensChatRef} srcDoc={streamChatDocument}
            title={template.name} tabIndex={-1} onLoad={syncChat}/>
        </div>
      </div>
    </div>}
  </div>;
  if (externalUrl) return <a ref={node => { mediaRef.current = node; }} className={`${mediaClass} community-preview`} href={chatStyleOutboundPath(externalUrl)} target="_blank" rel="noopener" aria-label={`${template.name} – ChatStyle (${t.ui.newTab})`}>{media}<span className="community-brand"><ChatStyleLogo/></span></a>;
  if (mode !== 'detail') return <Link ref={node => { mediaRef.current = node; }} prefetch={false} className={mediaClass} data-preview={template.slug} href={localizePath(`/overlays/${template.slug}/`, locale)} aria-label={`${template.name} – ${t.ui.details}`}>{media}</Link>;
  return <div className="detail-preview"><div ref={node => { mediaRef.current = node; }} className={mediaClass}>{media}</div></div>;
}
