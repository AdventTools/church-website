import type { Locale } from './types';

export const HTML_LANG: Record<Locale, string> = { ro: 'ro', en: 'en' };
export const OG_LOCALE: Record<Locale, string> = { ro: 'ro_RO', en: 'en_GB' };
export const INTL_TAG: Record<Locale, string> = { ro: 'ro-RO', en: 'en-GB' };

// Prefixează un path cu locale-ul: RO la rădăcină, EN la /en.
export function localePath(locale: Locale, path = '/'): string {
  if (locale === 'ro') return path || '/';
  if (!path || path === '/') return '/en';
  return `/en${path}`;
}

// Scoate ORICE prefix de locale dintr-un pathname (ro sau en). Server-side, usePathname()
// întoarce calea rescrisă intern (/ro/...), deci trebuie tratat și prefixul implicit.
export function stripLocale(pathname: string): string {
  for (const l of ['ro', 'en']) {
    if (pathname === `/${l}`) return '/';
    if (pathname.startsWith(`/${l}/`)) return pathname.slice(l.length + 1);
  }
  return pathname;
}

export function isLocale(v: string): v is Locale {
  return v === 'ro' || v === 'en';
}

type Dict = {
  nav: { home: string; about: string; whoWeAre: string; beliefs: string; firstVisit: string; projects: string; blog: string; devotionals: string; events: string; gallery: string; schedule: string; contact: string };
  devotionals: {
    title: string;
    meta: string;
    intro: string;
    readMore: string;
    empty: string;
    today: string;
    previous: string;
    source: string;
    readAtSource: string;
    feedIntro: string;
    unavailable: string;
    archive: string;
    homeCta: string;
    back: string;
    page: (n: number, total: number) => string;
  };
  projects: { title: string; meta: string; learnMore: string; visitSite: string; intro: string };
  blog: { title: string; meta: string; readMore: string; by: string; empty: string; intro: string; others: string };
  header: {
    live: string;
    liveNow: string;
    nextProgram: string;
    liveWatch: string;
    skip: string;
    homeAria: string;
    openMenu: string;
    closeMenu: string;
    liveAriaWatch: string;
    liveAriaRecent: string;
    switchTo: string;
    navMain: string;
    navMobile: string;
    langGroup: string;
  };
  hero: { cta: string; scrollAria: string; defaultTitle: string };
  home: {
    about: string;
    aboutCta: string;
    sermons: string;
    sermonsCta: string;
    schedule: string;
    scheduleCta: string;
    comingUp: string;
    events: string;
    eventsCta: string;
    eventsUpcomingLead: string;
    eventsPastLead: string;
    fvTitle: string;
    fvText: string;
    valuesTitle: string;
    valuesMore: string;
    beliefsTitle: string;
    beliefsMore: string;
    donateTitle: string;
    donateText: string;
    donateCta: string;
  };
  about: { title: string; history: string; gallery: string; meta: string };
  gallery: {
    title: string;
    subtitle: string;
    intro: string;
    meta: string;
    photos: string;
    videos: string;
    photosCta: string;
    videosCta: string;
    recent: string;
    album: string;
    video: string;
    empty: string;
    photosMeta: string;
    photosIntro: string;
    videosMeta: string;
    videosIntro: string;
    featured: string;
    newest: string;
    allVideos: string;
    channel: string;
    channelCta: string;
    otherAlbums: string;
    otherVideos: string;
    topicsNav: string;
    back: string;
    seeEvent: string;
    seePhotos: string;
    seeGallery: string;
    play: string;
    albumMeta: (title: string, count: string, date: string) => string;
    count: { albums: (n: number) => string; photos: (n: number) => string; videos: (n: number) => string };
  };
  schedule: { title: string; empty: string; sunset: string; meta: string; lead: (days: string, address: string) => string; firstVisit: string };
  events: { title: string; upcoming: string; past: string; others: string; empty: string; readMore: string; meta: string; showMore: string; showLess: string; upcomingIntro: string; pastIntro: string };
  contact: {
    title: string;
    details: string;
    phone: string;
    email: string;
    pastor: string;
    address: string;
    formTitle: string;
    meta: string;
    f: {
      lastName: string;
      firstName: string;
      email: string;
      phone: string;
      message: string;
      send: string;
      sending: string;
      sent: string;
      error: string;
    };
  };
  firstVisit: { faqTitle: string; closingTitle: string; ctaContact: string; ctaSchedule: string; meta: string };
  donations: {
    title: string;
    meta: (church: string) => string;
    lead: (church: string) => string;
    beneficiary: string;
    iban: string;
    details: string;
    bank: string;
    currency: string;
    copy: string;
    copied: string;
    copyFailed: string;
    copyLabel: (field: string) => string;
    destination: string;
    ownDetails: string;
    ownDetailsHint: string;
    howTitle: string;
    steps: [string, string, string];
    ownStep: string;
    projection: {
      scan: string;
      eyebrow: string;
      title: string;
      sub: string;
      purposeEyebrow: string;
      writeIn: (purpose: string) => string;
      fullscreen: string;
    };
    question: (church: string) => string;
    answer: (o: { church: string; beneficiary: string; iban: string; bank?: string; details: string }) => string;
  };
  footer: { social: string; nav: string; useful: string };
  music: {
    heading: string;
    play: string;
    conductors: string;
    more: string;
    less: string;
  };
  notFound: {
    title: string;
    text: string;
    cta: string;
    suggestions: string;
    links: { schedule: string; firstVisit: string; events: string; blog: string; contact: string };
  };
  cookies: { text: string; accept: string; reject: string };
  a11y: { close: string; prevPhoto: string; nextPhoto: string; openPhoto: string; galleryAlt: string };
};

const DICT: Record<Locale, Dict> = {
  ro: {
    nav: { home: 'Acasă', about: 'Despre noi', whoWeAre: 'Cine suntem', beliefs: 'Ce credem', firstVisit: 'Prima ta vizită', projects: 'Proiecte', blog: 'Blog', devotionals: 'Gândul de dimineață', events: 'Evenimente', gallery: 'Galerie', schedule: 'Program', contact: 'Contact' },
    devotionals: {
      title: 'Gândul de dimineață',
      meta: 'Gândul de dimineață: un verset și un gând scurt pentru fiecare zi, plus arhiva devoționalelor bisericii.',
      intro: 'Un gând scurt pentru începutul zilei, pornind de la un verset.',
      readMore: 'Citește',
      empty: 'În curând.',
      today: 'Gândul zilei',
      previous: 'Zilele trecute',
      source: 'Sursa',
      readAtSource: 'Citește pe solascriptura.ro',
      feedIntro: 'Gândurile din zilele trecute. Fiecare se citește întreg la sursă.',
      unavailable: 'Gândul zilei nu se poate încărca acum. Îl găsiți pe',
      archive: 'Devoționalele noastre',
      homeCta: 'Citește tot gândul',
      back: 'Înapoi la Gândul de dimineață',
      page: (n, total) => `Pagina ${n} din ${total}`,
    },
    projects: {
      title: 'Proiecte',
      meta: 'Proiectele Bisericii Adventiste „Speranța” din Cluj-Napoca — inițiative de sănătate, sprijin social și tineret prin care slujim comunitatea clujeană.',
      learnMore: 'Află mai multe',
      visitSite: 'Vizitează site-ul proiectului',
      intro: 'Credința prinde viață în fapte. Iată câteva dintre proiectele prin care comunitatea noastră din Cluj slujește orașul și oamenii lui.',
    },
    blog: {
      title: 'Blog',
      others: 'Alte articole',
      meta: 'Blogul Bisericii Adventiste „Speranța” din Cluj-Napoca — gânduri din Cuvânt, vești din viața comunității și încurajări pentru fiecare zi.',
      readMore: 'Citește articolul',
      by: 'de',
      empty: 'În curând vom publica primele articole. Revino curând!',
      intro: 'Gânduri din Cuvânt, vești din viața comunității și încurajări pentru drumul tău.',
    },
    header: {
      live: 'LIVE',
      liveNow: 'ÎN DIRECT',
      nextProgram: 'Următorul program:',
      liveWatch: 'În direct acum — urmărește',
      skip: 'Sari la conținut',
      homeAria: 'Acasă',
      openMenu: 'Deschide meniul',
      closeMenu: 'Închide meniul',
      liveAriaWatch: 'Urmărește transmisiunea live — în direct acum',
      liveAriaRecent: 'Vezi ultimele transmisiuni',
      switchTo: 'English',
      navMain: 'Navigație principală',
      navMobile: 'Navigație mobilă',
      langGroup: 'Limbă',
    },
    hero: { cta: 'Află programul', scrollAria: 'Derulează în jos', defaultTitle: 'Bine ați venit' },
    home: {
      about: 'Cine suntem',
      aboutCta: 'Află istoricul bisericii',
      sermons: 'Transmisiuni recente',
      sermonsCta: 'Vezi toate transmisiunile',
      schedule: 'Program',
      scheduleCta: 'Vezi întregul program',
      comingUp: 'Urmează:',
      events: 'Evenimente',
      eventsCta: 'Vezi toate evenimentele',
      eventsUpcomingLead: 'Ce urmează la biserica noastră.',
      eventsPastLead: 'Câteva dintre evenimentele noastre recente.',
      fvTitle: 'Vii pentru prima dată?',
      fvText: 'Îți spunem tot ce trebuie să știi: program, parcare, ținută și la ce să te aștepți.',
      valuesTitle: 'Ce ne definește',
      valuesMore: 'Citește mai multe despre ce credem',
      beliefsTitle: 'Ce credem',
      beliefsMore: 'Citește mai mult',
      donateTitle: 'Donații prin transfer bancar',
      donateText: 'O alternativă la darul în numerar: IBAN-ul și datele de plată, gata de copiat în aplicația băncii.',
      donateCta: 'Donează',
    },
    about: { title: 'Despre noi', history: 'Istoric', gallery: 'Galerie', meta: 'Povestea și valorile Bisericii Adventiste „Speranța” din Cluj-Napoca — istoricul comunității și galerie foto.' },
    gallery: {
      title: 'Galerie',
      subtitle: 'Din viața comunității',
      intro: 'Momente din viața bisericii: servicii, botezuri, concerte, tabere și zilele obișnuite care ne adună.',
      meta: 'Galeria foto și video a Bisericii Adventiste „Speranța” din Cluj-Napoca — albume pe teme și filme din viața comunității.',
      photos: 'Fotografii',
      videos: 'Video',
      photosCta: 'Vezi albumele',
      videosCta: 'Vezi filmele',
      recent: 'Adăugate recent',
      album: 'Album',
      video: 'Video',
      empty: 'Primele albume și filme apar aici în curând.',
      photosMeta: 'Albumele foto ale bisericii, pe teme: servicii, botezuri, concerte, tabere și alte momente din viața comunității.',
      photosIntro: 'Albumele bisericii, pe teme. Fiecare album are pozele lui, de la cel mai nou.',
      videosMeta: 'Filme din viața Bisericii Adventiste „Speranța” din Cluj-Napoca: concerte, botezuri, mărturii și momente din comunitate.',
      videosIntro: 'Filme alese din viața bisericii.',
      featured: 'Recomandat',
      newest: 'cel mai nou:',
      allVideos: 'Toate filmele',
      channel: 'Transmisiuni recente',
      channelCta: 'Vezi canalul de YouTube',
      otherAlbums: 'Alte albume',
      otherVideos: 'Alte filme',
      topicsNav: 'Teme',
      back: 'Înapoi la albume',
      seeEvent: 'Vezi evenimentul',
      seePhotos: 'Vezi fotografiile',
      seeGallery: 'Vezi toată galeria',
      play: 'Pornește filmul',
      albumMeta: (title, count, date) => `${title}: ${count}, ${date}.`,
      count: {
        albums: (n) => (n === 1 ? '1 album' : `${n} albume`),
        photos: (n) => (n === 1 ? '1 fotografie' : n % 100 >= 20 || n % 100 === 0 ? `${n} de fotografii` : `${n} fotografii`),
        videos: (n) => (n === 1 ? '1 film' : n % 100 >= 20 || n % 100 === 0 ? `${n} de filme` : `${n} filme`),
      },
    },
    schedule: { title: 'Program', empty: 'Programul va fi disponibil în curând.', sunset: 'Apusul soarelui — ora', meta: 'Programul serviciilor și întâlnirilor Bisericii Adventiste „Speranța” Cluj-Napoca. Serviciul divin are loc sâmbăta, pe Strada Moților 47.', lead: (days, address) => `Ne întâlnim ${days}, la adresa ${address}.`, firstVisit: 'Vii prima dată? Iată la ce să te aștepți.' },
    events: {
      title: 'Evenimente',
      others: 'Alte evenimente',
      upcoming: 'Evenimente viitoare',
      past: 'Evenimente trecute',
      empty: 'Momentan nu sunt evenimente programate. Revino în curând!',
      readMore: 'Citește mai mult',
      meta: 'Evenimentele Bisericii Adventiste „Speranța” din Cluj-Napoca — întâlniri, concerte, conferințe și activități ale comunității.',
      showMore: 'Vezi mai multe',
      showLess: 'Vezi mai puține',
      upcomingIntro: 'În ordine cronologică, începând cu cel mai apropiat.',
      pastIntro: 'Din arhiva comunității — cele mai recente întâi.',
    },
    contact: {
      title: 'Contact',
      details: 'Date de contact',
      phone: 'Telefon',
      email: 'E-mail',
      pastor: 'Pastor',
      address: 'Adresă',
      formTitle: 'Trimite-ne un mesaj',
      meta: 'Contactează Biserica Adventistă „Speranța” din Cluj-Napoca — adresă, telefon, e-mail și formular de mesaj. Strada Moților 47.',
      f: {
        lastName: 'Nume',
        firstName: 'Prenume',
        email: 'E-Mail',
        phone: 'Telefon',
        message: 'Mesajul tău',
        send: 'Trimite',
        sending: 'Se trimite…',
        sent: 'Mesajul tău a fost trimis cu succes!',
        error: 'A apărut o eroare. Te rugăm să încerci din nou.',
      },
    },
    firstVisit: {
      faqTitle: 'Întrebări frecvente',
      closingTitle: 'Ne bucurăm să te cunoaștem',
      ctaContact: 'Scrie-ne un mesaj',
      ctaSchedule: 'Vezi programul complet',
      meta: 'Vii prima dată la Biserica Adventistă „Speranța” din Cluj-Napoca? La ce oră încep serviciile, unde parchezi, cum te îmbraci, unde stau copiii.',
    },
    donations: {
      title: 'Donații',
      meta: (church) => `Donează prin transfer bancar pentru ${church}: beneficiar, IBAN și detalii de plată, gata de copiat.`,
      lead: (church) =>
        `Aici găsești datele pentru o donație prin transfer bancar către ${church}. Atinge „Copiază” la fiecare câmp și lipește-l în aplicația băncii tale.`,
      beneficiary: 'Beneficiar',
      iban: 'IBAN',
      details: 'Detalii plată',
      bank: 'Banca',
      currency: 'Moneda',
      copy: 'Copiază',
      copied: 'Copiat',
      copyFailed: 'Nu s-a putut copia. Ține apăsat pe text ca să-l copiezi.',
      copyLabel: (field) => `Copiază ${field}`,
      destination: 'Dacă vrei să susții ceva anume, scrie destinația în câmpul „Detalii plată”. Dacă nu scrii o destinație, darul tău merge la bugetul local al bisericii.',
      ownDetails: 'Scrie tu destinația darului',
      ownDetailsHint: 'De exemplu, proiectul sau scopul pentru care dai. Dacă lași câmpul gol, darul va fi folosit pentru nevoile bisericii.',
      howTitle: 'Cum donez',
      steps: [
        'Copiază IBAN-ul de mai sus.',
        'Deschide aplicația băncii tale și alege „Transfer nou”.',
        'Lipește IBAN-ul și beneficiarul, iar la „Detalii plată” pune textul de mai sus (sau destinația ta).',
      ],
      ownStep: 'Lipește IBAN-ul și beneficiarul, iar la „Detalii plată” scrie destinația darului tău.',
      projection: {
        scan: 'Scanează pentru a dona',
        eyebrow: 'Donații',
        title: 'Dăruiește cu bucurie',
        sub: 'Scanează codul și donează prin transfer bancar, din aplicația băncii tale.',
        purposeEyebrow: 'Donează pentru',
        writeIn: (purpose) => `La „Detalii plată” scrie: ${purpose}`,
        fullscreen: 'Click sau F pentru ecran complet',
      },
      question: (church) => `Cum pot dona pentru ${church}?`,
      answer: ({ church, beneficiary, iban, bank, details }) =>
        `Poți dona pentru ${church} prin transfer bancar în contul IBAN ${iban}` +
        (beneficiary ? `, beneficiar ${beneficiary}` : '') +
        (bank ? `, deschis la ${bank}` : '') +
        `. La „Detalii plată” scrie ${details ? `„${details}”` : 'destinația darului'}; dacă nu menționezi o destinație, darul merge la bugetul local al bisericii.`,
    },
    footer: { social: 'Social media', nav: 'Navigare', useful: 'Linkuri utile' },
    music: {
      heading: 'Ascultă și privește',
      play: 'Redă',
      conductors: 'Dirijori de-a lungul timpului',
      more: 'Vezi mai multe',
      less: 'Vezi mai puține',
    },
    notFound: {
      title: 'Pagina nu a fost găsită',
      text: 'Ne pare rău, pagina căutată nu există sau a fost mutată.',
      cta: 'Înapoi acasă',
      suggestions: 'Poate căutați una dintre acestea',
      links: {
        schedule: 'Când ne întâlnim, pe zile și ore.',
        firstVisit: 'La ce să vă așteptați când veniți prima dată.',
        events: 'Ce urmează la biserică.',
        blog: 'Articole și noutăți.',
        contact: 'Adresă, telefon și formular de mesaj.',
      },
    },
    cookies: {
      text: 'Folosim cookie-uri doar pentru a înțelege cum este folosit site-ul (statistici anonime). Le activăm numai cu acordul tău.',
      accept: 'Accept',
      reject: 'Refuz',
    },
    a11y: {
      close: 'Închide',
      prevPhoto: 'Fotografia anterioară',
      nextPhoto: 'Fotografia următoare',
      openPhoto: 'Deschide fotografia',
      galleryAlt: 'Fotografie din viața comunității Adventiste „Speranța” Cluj-Napoca',
    },
  },
  en: {
    nav: { home: 'Home', about: 'About us', whoWeAre: 'Who we are', beliefs: 'What we believe', firstVisit: 'Your first visit', projects: 'Projects', blog: 'Blog', devotionals: 'Morning thought', events: 'Events', gallery: 'Gallery', schedule: 'Schedule', contact: 'Contact' },
    devotionals: {
      title: 'Morning thought',
      meta: 'Morning thought: a Bible verse and a short reflection for each day, plus the archive of our devotionals.',
      intro: 'A short thought to start the day, drawn from a Bible verse.',
      readMore: 'Read',
      empty: 'Coming soon.',
      today: "Today's thought",
      previous: 'Previous days',
      source: 'Source',
      readAtSource: 'Read on solascriptura.ro',
      feedIntro: 'Thoughts from the previous days. Each one is read in full at the source.',
      unavailable: "Today's thought cannot be loaded right now. You can find it on",
      archive: 'Our devotionals',
      homeCta: 'Read the whole thought',
      back: 'Back to Morning thought',
      page: (n, total) => `Page ${n} of ${total}`,
    },
    projects: {
      title: 'Projects',
      meta: 'The projects of the Speranța Seventh-day Adventist Church in Cluj-Napoca — health, social-care, and youth initiatives through which we serve the community of Cluj.',
      learnMore: 'Learn more',
      visitSite: "Visit the project's website",
      intro: 'Faith comes to life through deeds. Here are some of the projects through which our community in Cluj serves the city and its people.',
    },
    blog: {
      title: 'Blog',
      others: 'More articles',
      meta: 'The blog of the Speranța Seventh-day Adventist Church in Cluj-Napoca — thoughts from Scripture, news from the life of our community, and encouragement for every day.',
      readMore: 'Read the article',
      by: 'by',
      empty: 'We will publish our first articles soon. Check back shortly!',
      intro: 'Thoughts from Scripture, news from the life of our community, and encouragement for your journey.',
    },
    header: {
      live: 'LIVE',
      liveNow: 'LIVE NOW',
      nextProgram: 'Next:',
      liveWatch: 'Live now — watch',
      skip: 'Skip to content',
      homeAria: 'Home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      liveAriaWatch: 'Watch the live broadcast — on air now',
      liveAriaRecent: 'See the latest broadcasts',
      switchTo: 'Română',
      navMain: 'Main navigation',
      navMobile: 'Mobile navigation',
      langGroup: 'Language',
    },
    hero: { cta: 'See the schedule', scrollAria: 'Scroll down', defaultTitle: 'Welcome' },
    home: {
      about: 'Who we are',
      aboutCta: "Discover the church's history",
      sermons: 'Recent broadcasts',
      sermonsCta: 'See all broadcasts',
      schedule: 'Schedule',
      scheduleCta: 'See the full schedule',
      comingUp: 'Coming up:',
      events: 'Events',
      eventsCta: 'See all events',
      eventsUpcomingLead: "What's coming up at our church.",
      eventsPastLead: 'A few of our recent events.',
      fvTitle: 'Visiting for the first time?',
      fvText: "We'll tell you everything you need to know: schedule, parking, dress, and what to expect.",
      valuesTitle: 'What defines us',
      valuesMore: 'Read more about what we believe',
      beliefsTitle: 'What we believe',
      beliefsMore: 'Read more',
      donateTitle: 'Give by bank transfer',
      donateText: 'An alternative to giving in cash: the IBAN and payment details, ready to copy into your banking app.',
      donateCta: 'Give',
    },
    about: { title: 'About us', history: 'Our history', gallery: 'Gallery', meta: 'The story and values of the Speranța (Hope) Seventh-day Adventist Church in Cluj-Napoca — our community history and photo gallery.' },
    gallery: {
      title: 'Gallery',
      subtitle: 'From the life of our community',
      intro: 'Moments from the life of the church: services, baptisms, concerts, camps, and the ordinary days that bring us together.',
      meta: 'The church photo and video gallery — albums by topic and films from the life of our community.',
      photos: 'Photos',
      videos: 'Video',
      photosCta: 'See the albums',
      videosCta: 'See the videos',
      recent: 'Recently added',
      album: 'Album',
      video: 'Video',
      empty: 'The first albums and videos will appear here soon.',
      photosMeta: 'The church photo albums, by topic: services, baptisms, concerts, camps, and other moments from community life.',
      photosIntro: 'Our albums, by topic. Each album has its own photos, newest first.',
      videosMeta: 'Videos from the life of the church: concerts, baptisms, testimonies, and community moments.',
      videosIntro: 'Selected videos from the life of the church.',
      featured: 'Featured',
      newest: 'newest:',
      allVideos: 'All videos',
      channel: 'Recent broadcasts',
      channelCta: 'Visit our YouTube channel',
      otherAlbums: 'Other albums',
      otherVideos: 'Other videos',
      topicsNav: 'Topics',
      back: 'Back to albums',
      seeEvent: 'See the event',
      seePhotos: 'See the photos',
      seeGallery: 'See the whole gallery',
      play: 'Play the video',
      albumMeta: (title, count, date) => `${title}: ${count}, ${date}.`,
      count: {
        albums: (n) => (n === 1 ? '1 album' : `${n} albums`),
        photos: (n) => (n === 1 ? '1 photo' : `${n} photos`),
        videos: (n) => (n === 1 ? '1 video' : `${n} videos`),
      },
    },
    schedule: { title: 'Schedule', empty: 'The schedule will be available soon.', sunset: 'Sunset —', meta: 'The schedule of services and gatherings of the Speranța Seventh-day Adventist Church in Cluj-Napoca. Divine Service is held on Saturdays, at Moților Street 47.', lead: (days, address) => `We meet on ${days}, at ${address}.`, firstVisit: 'First time here? See what to expect.' },
    events: {
      title: 'Events',
      others: 'Other events',
      upcoming: 'Upcoming events',
      past: 'Past events',
      empty: 'There are no events scheduled right now. Check back soon!',
      readMore: 'Read more',
      meta: 'Events of the Speranța Seventh-day Adventist Church in Cluj-Napoca — gatherings, concerts, conferences, and community activities.',
      showMore: 'See more',
      showLess: 'See fewer',
      upcomingIntro: 'In chronological order, starting with the nearest.',
      pastIntro: 'From the community archive — most recent first.',
    },
    contact: {
      title: 'Contact',
      details: 'Contact details',
      phone: 'Phone',
      email: 'E-mail',
      pastor: 'Pastor',
      address: 'Address',
      formTitle: 'Send us a message',
      meta: 'Contact the Speranța Seventh-day Adventist Church in Cluj-Napoca — address, phone, e-mail, and message form. Moților Street 47.',
      f: {
        lastName: 'Last name',
        firstName: 'First name',
        email: 'E-mail',
        phone: 'Phone',
        message: 'Your message',
        send: 'Send',
        sending: 'Sending…',
        sent: 'Your message has been sent successfully!',
        error: 'Something went wrong. Please try again.',
      },
    },
    firstVisit: {
      faqTitle: 'Frequently asked questions',
      closingTitle: 'We look forward to meeting you',
      ctaContact: 'Write us a message',
      ctaSchedule: 'See the full schedule',
      meta: 'First time at the Speranța Adventist Church in Cluj-Napoca? When services start, where to park, what to wear and where the children go.',
    },
    donations: {
      title: 'Donate',
      meta: (church) => `Give to ${church} by bank transfer: beneficiary, IBAN and payment details, ready to copy.`,
      lead: (church) =>
        `Here are the details for giving to ${church} by bank transfer. Tap “Copy” next to each field and paste it into your banking app.`,
      beneficiary: 'Beneficiary',
      iban: 'IBAN',
      details: 'Payment details',
      bank: 'Bank',
      currency: 'Currency',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Could not copy. Press and hold the text to copy it.',
      copyLabel: (field) => `Copy ${field}`,
      destination: 'If you want to support something specific, write it in the “Payment details” field. Without a stated purpose, your gift goes to the church’s local budget.',
      ownDetails: 'Write the purpose of your gift',
      ownDetailsHint: 'For example, the project or cause you are giving to. If you leave it empty, your gift will be used for the needs of the church.',
      howTitle: 'How to give',
      steps: [
        'Copy the IBAN above.',
        'Open your banking app and choose “New transfer”.',
        'Paste the IBAN and the beneficiary, and put the text above (or your own purpose) in “Payment details”.',
      ],
      ownStep: 'Paste the IBAN and the beneficiary, and write the purpose of your gift in “Payment details”.',
      projection: {
        scan: 'Scan to give',
        eyebrow: 'Donate',
        title: 'Give with joy',
        sub: 'Scan the code and give by bank transfer from your banking app.',
        purposeEyebrow: 'Give to',
        writeIn: (purpose) => `In “Payment details” write: ${purpose}`,
        fullscreen: 'Click or press F for full screen',
      },
      question: (church) => `How can I give to ${church}?`,
      answer: ({ church, beneficiary, iban, bank, details }) =>
        `You can give to ${church} by bank transfer to the IBAN ${iban}` +
        (beneficiary ? `, beneficiary ${beneficiary}` : '') +
        (bank ? `, held at ${bank}` : '') +
        `. In “Payment details” write ${details ? `“${details}”` : 'the purpose of your gift'}; without a stated purpose, the gift goes to the church’s local budget.`,
    },
    footer: { social: 'Social media', nav: 'Navigation', useful: 'Useful links' },
    music: {
      heading: 'Listen & watch',
      play: 'Play',
      conductors: 'Conductors over the years',
      more: 'See more',
      less: 'Show less',
    },
    notFound: {
      title: 'Page not found',
      text: "Sorry, the page you're looking for doesn't exist or has been moved.",
      cta: 'Back home',
      suggestions: 'You may be looking for one of these',
      links: {
        schedule: 'When we meet, by day and time.',
        firstVisit: 'What to expect when you come for the first time.',
        events: 'What is coming up at church.',
        blog: 'Articles and news.',
        contact: 'Address, phone and contact form.',
      },
    },
    cookies: {
      text: 'We use cookies only to understand how the site is used (anonymous statistics). We enable them only with your consent.',
      accept: 'Accept',
      reject: 'Reject',
    },
    a11y: {
      close: 'Close',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      openPhoto: 'Open photo',
      galleryAlt: 'A photo from the life of the Speranța Adventist community in Cluj-Napoca',
    },
  },
};

export function t(locale: Locale): Dict {
  return DICT[locale] ?? DICT.ro;
}
