import { getMessages, type Locale } from '@/lib/i18n';
import { getTemplate } from '@/lib/catalog';
import streamTemplates from '@/source/stream-templates.json';
import { PreviewMedia } from './preview-media';

export function StreamFeature({ slug, name, locale }: { slug: string; name: string; locale: Locale }) {
  const { home } = getMessages(locale);
  const hasStream = streamTemplates.includes(slug);
  const heading = hasStream ? home.streamDetail : home.streamOfficialPreview;
  const official = hasStream ? null : getTemplate(slug, locale);
  return (
    <section className="stream-feature" aria-labelledby="stream-feature-title">
      <div className="stream-feature-card">
        <div className="stream-feature-copy">
          <h2 id="stream-feature-title" data-reveal>{heading.replace('{name}', () => name)}</h2>
        </div>
        {official ? <div className="stream-official-preview"><PreviewMedia mode="detail" template={official}/></div> : <PreviewMedia mode="stream" template={{
          slug,
          name,
          image: '/assets/stream/scene.webp',
          video: '/assets/stream/scene.mp4',
        }}/>}
      </div>
    </section>
  );
}
