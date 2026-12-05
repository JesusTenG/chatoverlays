import { getHeroPreviewDocuments } from '@/lib/hero-previews';

export const dynamic = 'force-static';
export function GET() { return Response.json(getHeroPreviewDocuments('en')); }
