import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import catalog from '@/source/catalog.json';
import freeCatalog from '@/source/free-templates.json';
import { OutboundRedirect } from '@/components/outbound-redirect';

const slugs = [...new Set(['chatstyle', ...catalog.map(template => template.slug), ...freeCatalog.templates.map(template => template.slug)])];

export const metadata: Metadata = { title: 'Weiter zu ChatStyle', robots: { index: false, follow: false } };
export function generateStaticParams() { return slugs.map(slug => ({ slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();
  return <OutboundRedirect slug={slug}/>;
}
