import * as SunCalc from 'suncalc';
import type { Locale } from './types';
import { localePath } from './i18n';
import { site } from '@/config/site';

const toDate = (d: string | Date): Date => (d instanceof Date ? d : new Date(d));
const tag = (locale: Locale = 'ro'): string => (locale === 'en' ? 'en-GB' : 'ro-RO');

export function formatToLocalDate(date: string | Date, locale: Locale = 'ro'): string {
  return toDate(date)
    .toLocaleDateString(tag(locale), { day: 'numeric', month: 'long', year: 'numeric' })
    .replace(/ \w/, (c) => c.toUpperCase());
}

export function formatToLocalDayName(date: string | Date, locale: Locale = 'ro'): string {
  return toDate(date)
    .toLocaleDateString(tag(locale), { weekday: 'long' })
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function formatToYYYYMMDD(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** range(1, 5) => [1, 2, 3, 4, 5] */
export const range = (from: number, to: number, step = 1): number[] => {
  const out: number[] = [];
  for (let i = from; i <= to; i += step) out.push(i);
  return out;
};

export const getDayName = (dayNumber: number): string => {
  // 1 = Duminica ... 6 = Vineri, restul = Sambata
  const days = ['Sambata', 'Duminica', 'Luni', 'Marti', 'Miercuri', 'Joi', 'Vineri'];
  return days[dayNumber] ?? 'Sambata';
};

/**
 * Current wall-clock time at the church (site.timeZone), encoded as a UTC timestamp.
 * Read it only with getUTC* / setUTC* or format it with timeZone 'UTC'.
 */
export const churchWallClock = (date: Date = new Date()): Date => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: site.timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes): number => Number(parts.find((p) => p.type === type)?.value);
  return new Date(Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute')));
};

// Data următoarei zile date (ex. pentru 6 = următoarea vineri). Sâmbăta se tratează ca vineri.
// Returned at 12:00 UTC of that calendar day at the church, so the weekday reads the same in any zone.
export const getNextDate = (dayOfWeek: number): Date => {
  const now = churchWallClock();
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));
  if (date.getUTCDay() === 6) date.setUTCDate(date.getUTCDate() - 1);
  date.setUTCDate(date.getUTCDate() + ((dayOfWeek + 6 - date.getUTCDay()) % 7));
  return date;
};

// Ora apusului la locația bisericii (pentru începutul Sabatului). Coordonate din config/site.ts.
export const getSunsetForDay = (date: Date): string => {
  const sunset = SunCalc.getTimes(date, site.geo.lat, site.geo.lng).sunset;
  if (!sunset || Number.isNaN(sunset.getTime())) return '';
  return new Intl.DateTimeFormat('ro-RO', {
    timeZone: site.timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(sunset);
};

export const getFormattedPeriod = (start: string | Date, end: string | Date, locale: Locale = 'ro'): string => {
  const s = toDate(start);
  const e = toDate(end);
  const fs = formatToLocalDate(s, locale);
  const fe = formatToLocalDate(e, locale);

  if (fs === fe) return fs; // o singură zi
  if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) return `${s.getDate()} - ${fe}`;
  if (s.getFullYear() === e.getFullYear()) {
    const dayMonthStart = s
      .toLocaleDateString(tag(locale), { day: 'numeric', month: 'long' })
      .replace(/ \w/, (c) => c.toUpperCase());
    return `${dayMonthStart} - ${fe}`;
  }
  return `${fs} - ${fe}`;
};

export const slugify = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Segmentul de URL al unei pagini de detaliu: slug curat dacă există (ex. „amicus”),
// altfel forma veche „{id}-{titlu}” (compatibilitate pentru conținut fără slug).
type Sluggable = { id: number; title: string; slug?: string };
export const detailSeg = (e: Sluggable): string => e.slug || `${e.id}-${slugify(e.title)}`;

export const projectHref = (e: Sluggable, locale: Locale = 'ro'): string => localePath(locale, `/proiecte/${detailSeg(e)}`);
export const eventHref = (e: Sluggable, locale: Locale = 'ro'): string => localePath(locale, `/evenimente/${detailSeg(e)}`);
export const articleHref = (e: Sluggable, locale: Locale = 'ro'): string => localePath(locale, `/blog/${detailSeg(e)}`);
export const albumHref = (e: Sluggable, locale: Locale = 'ro'): string => localePath(locale, `/galerie/foto/${detailSeg(e)}`);
export const devotionalHref = (e: Sluggable, locale: Locale = 'ro'): string => localePath(locale, `/gandul-de-dimineata/${detailSeg(e)}`);

// Id-ul de 11 caractere din orice formă de link YouTube (watch, youtu.be, shorts, embed, live).
export const youtubeId = (url: string): string => {
  const m = (url || '').match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : '';
};

// Imaginea filmului de pe YouTube. `hqdefault` există pentru orice film (`maxresdefault` nu);
// e 4:3 cu benzi negre sus și jos, pe care decuparea 16:9 din pagină le taie exact.
export const youtubeThumb = (id: string): string => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

// Albumele și filmele grupate pe temă, în ordinea temelor; ce n-are temă vine la final.
export function groupByTopic<T extends { topic: { name: string; order: number } | null }>(
  items: T[],
  locale: Locale = 'ro',
): { name: string | null; slug: string; items: T[] }[] {
  const groups = new Map<string, { name: string | null; order: number; items: T[] }>();
  for (const it of items) {
    const key = it.topic?.name ?? '';
    const g = groups.get(key) ?? { name: it.topic?.name ?? null, order: it.topic?.order ?? Infinity, items: [] };
    g.items.push(it);
    groups.set(key, g);
  }
  return [...groups.values()]
    .sort((a, b) => a.order - b.order || (a.name ?? '').localeCompare(b.name ?? '', locale))
    .map((g) => ({ name: g.name, slug: g.name ? slugify(g.name) : locale === 'en' ? 'other' : 'alte', items: g.items }));
}

// Din segmentul de URL: dacă începe cu cifre e forma veche → întoarce id-ul (pentru redirect 301).
export const parseEventId = (idAndTitle: string): string => idAndTitle.split('-')[0];
export const legacyId = (seg: string): string | null => (/^\d/.test(seg) ? seg.split('-')[0] : null);

// Un eveniment merită pagină proprie (e clickabil) doar dacă are ceva ÎN PLUS față de listă:
// rezumat, descriere reală (nu doar titlul repetat), imagine, locație sau link Facebook.
export const hasEventDetail = (e: {
  intro?: string;
  content?: string;
  title: string;
  smallImg?: string;
  largeImg?: string;
  locationName?: string;
  facebookLink?: string;
}): boolean => {
  const norm = (s?: string) => (s || '').replace(/\s+/g, ' ').trim();
  return !!(
    norm(e.intro) ||
    (norm(e.content) && norm(e.content) !== norm(e.title)) ||
    e.smallImg ||
    e.largeImg ||
    e.locationName ||
    e.facebookLink
  );
};

export const summarize = (text: string, max = 160): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
};
