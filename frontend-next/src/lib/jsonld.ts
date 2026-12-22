import type { ChurchInfo, Contact, Program, ChurchEvent, PhotoAlbum, GalleryVideo } from './types';
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, GEO, STREET, LOCALITY, absoluteUrl, eventSummary, DEFAULT_OG_IMAGE, LOGO_IMAGE } from './seo';
import { site, siteSlogan } from '@/config/site';
import { SOURCE_NAME, SOURCE_URL, type DailyThought } from './solascriptura';
import { detailSeg, formatToLocalDate, nextOccurrence } from './utils';
import { localePath } from './i18n';

const clean = (s: string) => (s || '').replace(/\s+/g, ' ').trim();

const DAY_SCHEMA: Record<string, string> = {
  Duminica: 'https://schema.org/Sunday',
  Luni: 'https://schema.org/Monday',
  Marti: 'https://schema.org/Tuesday',
  Miercuri: 'https://schema.org/Wednesday',
  Joi: 'https://schema.org/Thursday',
  Vineri: 'https://schema.org/Friday',
  Sambata: 'https://schema.org/Saturday',
};

const POSTAL = {
  '@type': 'PostalAddress',
  streetAddress: STREET,
  addressLocality: LOCALITY,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

export function churchJsonLd(info: ChurchInfo | null, contact: Contact | null, programs: Program[] = [], locale: 'ro' | 'en' = 'ro') {
  const openingHours = programs
    .filter((p) => DAY_SCHEMA[p.day] && p.time)
    .map((p) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_SCHEMA[p.day],
      opens: p.time,
      name: p.name,
    }));

  const sameAs = [info?.facebookLink, info?.youtubeLink, info?.instagramLink].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Church',
    '@id': `${SITE_URL}/#church`,
    additionalType: 'https://schema.org/PlaceOfWorship',
    name: info?.churchName || SITE_NAME,
    alternateName: site.alternateNames,
    url: SITE_URL,
    description: info?.description || DEFAULT_DESCRIPTION,
    slogan: siteSlogan(locale),
    logo: absoluteUrl(LOGO_IMAGE),
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    address: POSTAL,
    geo: { '@type': 'GeoCoordinates', latitude: GEO.lat, longitude: GEO.lng },
    hasMap: info?.locationMapLink || undefined,
    ...(contact?.phone ? { telephone: contact.phone } : {}),
    ...(contact?.email ? { email: contact.email } : {}),
    ...(contact?.phone || contact?.email
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'general',
            ...(contact?.phone ? { telephone: contact.phone } : {}),
            ...(contact?.email ? { email: contact.email } : {}),
            availableLanguage: ['ro', 'en'],
          },
        }
      : {}),
    ...(contact?.pastor ? { employee: { '@type': 'Person', name: contact.pastor, jobTitle: 'Pastor' } } : {}),
    knowsLanguage: ['ro', 'en'],
    areaServed: { '@type': 'City', name: site.areaServed },
    foundingDate: site.foundingYear,
    isAccessibleForFree: true,
    publicAccess: true,
    keywords: site.keywords,
    parentOrganization: {
      '@type': 'Organization',
      name: site.parentOrganization.name,
      url: site.parentOrganization.url,
    },
    ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteJsonLd(locale: 'ro' | 'en' = 'ro') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
    publisher: { '@id': `${SITE_URL}/#church` },
  };
}

// Tipizează pagina pentru motoare/AI: WebPage/AboutPage/ContactPage/CollectionPage, legată de site + entitatea Church.
export function webPageJsonLd(opts: {
  type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  name: string;
  path: string;
  description?: string;
  locale?: 'ro' | 'en';
  image?: string;
  speakable?: boolean;
}) {
  const { type = 'WebPage', name, path, description, locale = 'ro', image, speakable } = opts;
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#church` },
    ...(image ? { primaryImageOfPage: absoluteUrl(image) } : {}),
    ...(speakable
      ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2', '.speakable'] } }
      : {}),
  };
}

// Serviciile săptămânale ca Event-uri recurente — răspuns clar la „când se întâlnește biserica?" pentru AI/Google.
export function recurringServicesJsonLd(programs: Program[], locale: 'ro' | 'en' = 'ro') {
  const items = programs
    .filter((p) => DAY_SCHEMA[p.day] && p.time)
    .map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Event',
        name: p.name,
        // Google cere o dată de început: următoarea întâlnire din orar.
        startDate: nextOccurrence(p.day, p.time),
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        eventSchedule: {
          '@type': 'Schedule',
          repeatFrequency: 'P1W',
          byDay: DAY_SCHEMA[p.day],
          startTime: p.time,
        },
        location: { '@id': `${SITE_URL}/#church` },
        organizer: { '@id': `${SITE_URL}/#church` },
        isAccessibleForFree: true,
        inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
      },
    }));
  return { '@context': 'https://schema.org', '@type': 'ItemList', name: locale === 'en' ? 'Weekly services' : 'Programul săptămânal', itemListElement: items };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(qa: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    })),
  };
}

export function eventJsonLd(event: ChurchEvent, locale: 'ro' | 'en' = 'ro') {
  const cover = event.largeImg || event.smallImg;
  // Locația reală a evenimentului (ex. o sală externă); dacă lipsește, e la biserică.
  const place = event.locationName
    ? {
        '@type': 'Place',
        name: event.locationName,
        ...(event.locationAddress
          ? { address: { '@type': 'PostalAddress', streetAddress: event.locationAddress, addressLocality: LOCALITY, addressCountry: 'RO' } }
          : {}),
        ...(event.locationMapLink ? { hasMap: event.locationMapLink } : {}),
      }
    : { '@type': 'Place', name: SITE_NAME, address: POSTAL };
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.startDate,
    endDate: event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    description: clean(eventSummary(event, locale)).slice(0, 500),
    url: absoluteUrl(localePath(locale, `/evenimente/${detailSeg(event)}`)),
    inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
    ...(cover ? { image: [absoluteUrl(cover)] } : {}),
    location: place,
    organizer: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
  };
}

// Un album: pagina e chiar galeria. Imaginile se plafonează la 30, cât ajunge ca semnal; restul
// le găsește oricum crawlerul în pagină.
export function imageGalleryJsonLd(album: PhotoAlbum, path: string, locale: 'ro' | 'en' = 'ro') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    '@id': `${absoluteUrl(path)}#gallery`,
    url: absoluteUrl(path),
    name: album.title,
    ...(album.description ? { description: clean(album.description) } : {}),
    datePublished: album.date,
    inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#church` },
    image: album.photos.slice(0, 30).map((p) => ({
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(p.large || p.small),
      caption: p.alt,
    })),
  };
}

// Google cere pentru un film: nume, miniatură și data încărcării; descrierea lipsă se înlocuiește
// cu titlul, nu se inventează.
export function videoJsonLd(v: GalleryVideo, locale: 'ro' | 'en' = 'ro') {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: clean(v.description || v.title),
    thumbnailUrl: [absoluteUrl(v.thumbnail)],
    uploadDate: v.date,
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    inLanguage: locale === 'en' ? 'en-GB' : 'ro-RO',
    publisher: { '@id': `${SITE_URL}/#church` },
  };
}

// Gândul zilei preluat de la Sola Scriptura: operă a lor, cu sursa declarată, nu a bisericii.
export function dailyThoughtJsonLd(d: DailyThought) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: `Gândul zilei, ${formatToLocalDate(d.date, 'ro')}`,
    ...(d.reference ? { about: d.reference } : {}),
    text: clean([d.verse, ...d.paragraphs].join(' ')),
    datePublished: d.date,
    inLanguage: 'ro-RO',
    author: { '@type': 'Organization', name: SOURCE_NAME, url: SOURCE_URL },
    isBasedOn: d.url,
  };
}

export function videoListJsonLd(videos: { id: string; title: string; published: string; thumb: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: videos.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'VideoObject',
        name: v.title,
        description: v.title,
        thumbnailUrl: v.thumb,
        uploadDate: v.published,
        embedUrl: `https://www.youtube.com/embed/${v.id}`,
        contentUrl: v.url,
      },
    })),
  };
}
