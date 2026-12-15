import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { ImprintPage, legalMetadata } from '@/components/legal-pages';
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { const { locale } = await params; if (!isLocale(locale)) notFound(); return legalMetadata(locale, 'imprint'); }
export default function Page() { return <ImprintPage/>; }
