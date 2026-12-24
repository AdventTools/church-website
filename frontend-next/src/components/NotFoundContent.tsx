'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import PageHeader from './PageHeader';
import Section from './Section';
import { t, localePath, isLocale } from '@/lib/i18n';
import type { Locale } from '@/lib/types';
import styles from './NotFoundContent.module.scss';

export default function NotFoundContent({ image }: { image?: string }) {
  const { lang } = useParams<{ lang?: string }>();
  const locale: Locale = lang && isLocale(lang) ? lang : 'ro';
  const { nav, notFound } = t(locale);

  const links = [
    { href: '/program', label: nav.schedule, text: notFound.links.schedule },
    { href: '/prima-vizita', label: nav.firstVisit, text: notFound.links.firstVisit },
    { href: '/evenimente', label: nav.events, text: notFound.links.events },
    { href: '/blog', label: nav.blog, text: notFound.links.blog },
    { href: '/contact', label: nav.contact, text: notFound.links.contact },
  ];

  return (
    <>
      <PageHeader title={notFound.title} image={image} />

      <Section>
        <div className={styles.wrap}>
          <p className={styles.text}>{notFound.text}</p>
          <Link href={localePath(locale, '/')} className="btn">
            {notFound.cta}
          </Link>

          <h2 className={styles.heading}>{notFound.suggestions}</h2>
          <ul className={styles.links}>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={localePath(locale, l.href)}>
                  <strong>{l.label}</strong>
                  <span>{l.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
