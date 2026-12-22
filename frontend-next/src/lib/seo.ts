import type { Metadata } from 'next';
import type { ChurchEvent, Locale } from './types';
import { localePath, OG_LOCALE } from './i18n';
import { getFormattedPeriod } from './utils';
import { site, siteName as siteNameCfg } from '@/config/site';

// Valorile concrete stau în config/site.ts (fișierul unic de rebrand). Aici doar re-export.
export const SITE_URL = site.url;
export const SITE_NAME = site.name.ro;
export const SITE_NAME_EN = site.name.en;
export const siteName = (locale: Locale): string => siteNameCfg(locale);
export const DEFAULT_DESCRIPTION = site.description.ro;
export const GEO = site.geo;
export const STREET = site.address.street;
export const LOCALITY = site.address.locality;

export function absoluteUrl(path = ''): string {
  return path.startsWith('http') ? path : `${SITE_URL}${path}`;
}

// Cardul folosit la partajare când pagina nu are imagine proprie, și sigla pentru datele structurate.
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const LOGO_IMAGE = '/logo.svg';

// Descriere pentru Google și partajare: fără semne Markdown, cel mult 160 de caractere. Taie la
// sfârșit de propoziție; dacă prima propoziție e prea lungă, la ultimul cuvânt întreg.
export function metaDescription(text = '', max = 160): string {
  const clean = text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (clean.length <= max) return clean;
  let out = '';
  for (const sentence of clean.match(/[^.!?]+[.!?]+["”)]*\s*/g) ?? []) {
    if ((out + sentence).trimEnd().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '')}…`;
}

// Google taie titlurile pe la 60-65 de caractere: când numele întreg al bisericii nu mai încape
// după titlul paginii, se folosește numele scurt, iar la titluri foarte lungi rămâne doar titlul.
function pageTitle(title: string | undefined, locale: Locale): Metadata['title'] {
  if (!title || `${title} | ${siteName(locale)}`.length <= 65) return title;
  const short = `${title} | ${site.shortName}`;
  return { absolute: short.length <= 70 ? short : title };
}

// Multe evenimente au doar titlu, dată și afiș: descrierea se completează cu data și locul,
// luate din aceleași câmpuri care se văd pe pagină.
export function eventSummary(event: ChurchEvent, locale: Locale): string {
  const own = (event.intro || event.content || '').replace(/\s+/g, ' ').trim();
  const text = own === event.title ? '' : own;
  if (text.length >= 70) return text;
  const place = event.locationName
    ? [event.locationName, event.locationAddress].filter(Boolean).join(', ')
    : `${siteName(locale)}, ${STREET}`;
  const period = getFormattedPeriod(event.startDate, event.endDate, locale);
  const facts = `${event.title}: ${period}, ${place}.`;
  return text ? `${facts} ${text}` : facts;
}

type PageMetaInput = {
  locale?: Locale;
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  // Override hreflang (ex. pagini de eveniment unde perechea RO↔EN are id/slug diferite).
  languages?: Record<string, string>;
};

// Metadata coerentă pe pagină: canonical + hreflang (ro/en/x-default) + Open Graph + Twitter.
export function pageMetadata({
  locale = 'ro',
  title,
  description: text,
  path = '',
  image,
  type = 'website',
  noindex,
  languages: languagesOverride,
}: PageMetaInput): Metadata {
  const description = text ? metaDescription(text) : undefined;
  const canonical = absoluteUrl(localePath(locale, path));
  const languages = languagesOverride ?? {
    ro: absoluteUrl(path || '/'),
    en: absoluteUrl(localePath('en', path)),
    'x-default': absoluteUrl(path || '/'),
  };
  const img = absoluteUrl(image || DEFAULT_OG_IMAGE);
  const ownImage = Boolean(image);
  return {
    title: pageTitle(title, locale),
    description,
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      type,
      siteName: siteName(locale),
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[locale === 'en' ? 'ro' : 'en'],
      images: [ownImage ? { url: img } : { url: img, width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
