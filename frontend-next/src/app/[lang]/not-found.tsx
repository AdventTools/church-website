import type { Metadata } from 'next';
import NotFoundContent from '@/components/NotFoundContent';
import { getBackgroundImages } from '@/lib/strapi';
import { t, isLocale } from '@/lib/i18n';
import type { Locale } from '@/lib/types';
import { site } from '@/config/site';

export async function generateMetadata({ params }: { params?: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = (await params)?.lang ?? '';
  const locale: Locale = isLocale(lang) ? lang : 'ro';
  return {
    title: { absolute: `${t(locale).notFound.title} | ${site.shortName}` },
    robots: { index: false, follow: true },
    // Altfel moștenește din layout adresa canonică a primei pagini.
    alternates: {},
  };
}

// Next nu dă limba componentei `not-found`, așa că textele stau într-o componentă client, care o ia din rută.
export default async function NotFound() {
  const bg = await getBackgroundImages();
  return <NotFoundContent image={bg.home} />;
}
