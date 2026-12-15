import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { PrivacyPage, legalMetadata } from '@/components/legal-pages';
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { const { locale } = await params; if (!isLocale(locale)) notFound(); return legalMetadata(locale, 'privacy'); }
export default async function Page({ params }: Props) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <PrivacyPage locale={locale}/>; }
