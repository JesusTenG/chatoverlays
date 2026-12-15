'use client';

import { useEffect, useState } from 'react';

export function useStreamChatDocument(slug: string, locale: string, detail = false, enabled = true) {
  const [document, setDocument] = useState('');

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    fetch(`/assets/stream/chat/${slug}.json`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`Stream chat ${slug}: ${response.status}`);
        return response.json() as Promise<{ html: string }>;
      })
      .then(({ html }) => setDocument(html.replace('<html lang="en">',
        `<html lang="${locale}" data-preview-language="${locale}"${detail ? ' data-preview-mode="detail"' : ''}>`)))
      .catch(error => { if (!controller.signal.aborted) console.error(error); });
    return () => controller.abort();
  }, [slug, locale, detail, enabled]);

  return document;
}

export function StreamChatDetailFrame({ slug, title, locale }: { slug: string; title: string; locale: string }) {
  const document = useStreamChatDocument(slug, locale, true);
  return <iframe srcDoc={document} title={title} loading="lazy"/>;
}
