'use client';

import JsonLd from '@/components/seo/JsonLd';
import { SITE_URL } from '@/lib/constants';
import { useLanguage } from '@/lib/i18n/LanguageContext';

/** Only mount on index pages. Detail pages have their own breadcrumbs. */
const SECTIONS = {
  'about-us': {
    path: '/about-us',
    title: { en: 'About Us', id: 'Tentang Kami' },
    type: 'AboutPage',
    description: {
      en: 'Discover Arsalynk, an integrated enterprise technology ecosystem, deep learning intelligence, and scalable digital architecture.',
      id: 'Pelajari arsitektur Arsalynk—profil korporat, kepemimpinan eksekutif, dan filosofi ekosistem teknologi enterprise terpadu kami.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
  'our-solution': {
    path: '/our-solution',
    title: { en: 'Our Solution', id: 'Solusi Kami' },
    type: 'CollectionPage',
    description: {
      en: 'Arsalynk enterprise solutions: custom ERP architecture, deep learning AI, connected IoT ecosystems, and scalable web development.',
      id: 'Solusi teknologi enterprise Arsalynk: arsitektur ERP kustom, deep learning AI, ekosistem IoT terhubung, dan pengembangan web berskala tinggi.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
  'our-business': {
    path: '/our-solution',
    title: { en: 'Our Solution', id: 'Solusi Kami' },
    type: 'CollectionPage',
    description: {
      en: 'Arsalynk specialized enterprise solution suite: ERP systems, deep learning data engineering, smart IoT, and digital web apps.',
      id: 'Rangkaian solusi enterprise Arsalynk: sistem ERP, rekayasa data deep learning, smart IoT, dan aplikasi web digital.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
  'our-works': {
    path: '/our-solution',
    title: { en: 'Our Solution', id: 'Solusi Kami' },
    type: 'CollectionPage',
    description: {
      en: 'Arsalynk enterprise technology solutions, workflow automation, and custom software architecture.',
      id: 'Solusi teknologi enterprise, otomatisasi alur kerja, dan arsitektur perangkat lunak kustom Arsalynk.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
  'insight-programs': {
    path: '/insight-programs',
    title: { en: 'Insight & Programs', id: 'Wawasan & Program' },
    type: 'CollectionPage',
    description: {
      en: 'Enterprise case studies and executive leadership perspectives on modern technology and operating models.',
      id: 'Studi kasus enterprise dan perspektif kepemimpinan eksekutif tentang teknologi modern dan model operasional.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
  'case-studies': {
    path: '/insight-programs/case-studies',
    title: { en: 'Case Studies', id: 'Studi Kasus' },
    type: 'CollectionPage',
    description: {
      en: 'Documented real-world case studies of enterprise technology deployments, ERP systems, and IoT telematics.',
      id: 'Dokumentasi studi kasus nyata implementasi teknologi enterprise, sistem ERP, dan telematika IoT.',
    },
    ancestors: [
      {
        name: { en: 'Insight & Programs', id: 'Wawasan & Program' },
        path: '/insight-programs',
      },
    ],
  },
  'leadership-thoughts': {
    path: '/insight-programs/leadership-thoughts',
    title: { en: 'Leadership Thoughts', id: 'Pemikiran Kepemimpinan' },
    type: 'Blog',
    description: {
      en: 'Executive perspectives on workflow architecture, data governance, and organizational resilience.',
      id: 'Perspektif eksekutif tentang arsitektur alur kerja, tata kelola data, dan ketahanan organisasi.',
    },
    ancestors: [
      {
        name: { en: 'Insight & Programs', id: 'Wawasan & Program' },
        path: '/insight-programs',
      },
    ],
  },
  'contact-us': {
    path: '/contact-us',
    title: { en: 'Contact Us', id: 'Hubungi Kami' },
    type: 'ContactPage',
    description: {
      en: 'Connect with Arsalynk enterprise technology specialists via official WhatsApp, corporate email, or our Jakarta office.',
      id: 'Terhubung dengan spesialis teknologi enterprise Arsalynk melalui WhatsApp resmi, email korporat, atau kantor Jakarta kami.',
    },
    ancestors: [] as { name: { en: string; id: string }; path: string }[],
  },
} as const;

export default function SectionPageJsonLd({
  section,
}: {
  section: keyof typeof SECTIONS;
}) {
  const { locale } = useLanguage();
  const isId = locale === 'id';
  const prefix = isId ? '/id' : '';
  const page = SECTIONS[section];
  const url = `${SITE_URL}${prefix}${page.path}`;
  const homeUrl = isId ? `${SITE_URL}/id` : `${SITE_URL}/`;
  const title = isId ? page.title.id : page.title.en;
  const description = isId ? page.description.id : page.description.en;

  const crumbs = [
    { name: isId ? 'Beranda' : 'Home', url: homeUrl },
    ...page.ancestors.map((a) => ({
      name: isId ? a.name.id : a.name.en,
      url: `${SITE_URL}${prefix}${a.path}`,
    })),
    { name: title, url },
  ];

  return (
    <JsonLd
      id={`section-schema-${section}`}
      data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            itemListElement: crumbs.map(({ name, url: itemUrl }, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item: itemUrl,
            })),
          },
          {
            '@type': page.type,
            '@id': `${url}#webpage`,
            url,
            name: `${title} | Arsalynk`,
            description,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: { '@id': `${SITE_URL}/#organization` },
            breadcrumb: { '@id': `${url}#breadcrumb` },
            inLanguage: isId ? ['id-ID', 'en-US'] : ['en-US', 'id-ID'],
          },
        ],
      }}
    />
  );
}
