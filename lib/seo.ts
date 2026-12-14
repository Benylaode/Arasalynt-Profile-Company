import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { BRAND } from '@/lib/seo/brand';
import { SOLUTION_SERVICES } from '@/lib/our-solution.data';
import type { Locale } from '@/lib/i18n/config';

/**
 * 6 Pilar Utama Navigasi Sitelinks Arsalynk (Target 6-Pack Sitelinks Google SERP)
 * Deskripsi ditulis ringkas (110–140 karakter) agar Google dapat menampilkannya
 * secara utuh sebagai snippet 2-baris di bawah judul sitelink tanpa terpotong (...).
 */
export const SITE_NAVIGATION_ITEMS_EN = [
  {
    name: 'Our Solution',
    href: '/our-solution',
    description:
      'Integrated enterprise ERP architecture, smart IoT telemetry, AI data intelligence, and custom software engineering.',
  },
  {
    name: 'About Us',
    href: '/about-us',
    description:
      'Discover Arsalynk corporate profile, executive leadership team, and our unified enterprise technology ecosystem philosophy.',
  },
  {
    name: 'Insight & Programs',
    href: '/insight-programs',
    description:
      'Explore strategic insights, enterprise implementation case studies, and executive technology leadership thoughts.',
  },
  {
    name: 'Case Studies',
    href: '/insight-programs/case-studies',
    description:
      'Real-world enterprise implementations: MarkaSuite ERP, MarkaPlus AI, MyBOS fleet IoT, AdsVar, and Craftivation.',
  },
  {
    name: 'Leadership Thoughts',
    href: '/insight-programs/leadership-thoughts',
    description:
      'Executive perspectives on digital workflow architecture, enterprise data integration, and organizational governance.',
  },
  {
    name: 'Contact Us',
    href: '/contact-us',
    description:
      'Consult your enterprise digital transformation, custom ERP, and software engineering needs with Arsalynk architects.',
  },
];

export const SITE_NAVIGATION_ITEMS_ID = [
  {
    name: 'Solusi Kami',
    href: '/id/our-solution',
    description:
      'Layanan arsitektur ERP kustom, sistem smart IoT, inteligensi data AI, dan pengembangan perangkat lunak enterprise.',
  },
  {
    name: 'Tentang Kami',
    href: '/id/about-us',
    description:
      'Mengenal profil korporat, visi misi, jajaran kepemimpinan eksekutif, dan filosofi ekosistem teknologi Arsalynk.',
  },
  {
    name: 'Wawasan & Program',
    href: '/id/insight-programs',
    description:
      'Pusat wawasan strategis, studi kasus implementasi proyek, dan pemikiran kepemimpinan teknologi enterprise kami.',
  },
  {
    name: 'Studi Kasus',
    href: '/id/insight-programs/case-studies',
    description:
      'Dokumentasi studi kasus implementasi nyata: MarkaSuite ERP, MarkaPlus AI, MyBOS fleet IoT, dan platform digital.',
  },
  {
    name: 'Pemikiran Kepemimpinan',
    href: '/id/insight-programs/leadership-thoughts',
    description:
      'Pandangan eksekutif tentang arsitektur alur kerja digital, integrasi data AI, dan tata kelola sistem enterprise.',
  },
  {
    name: 'Hubungi Kami',
    href: '/id/contact-us',
    description:
      'Konsultasikan kebutuhan transformasi digital, ERP kustom, dan rekayasa perangkat lunak bersama arsitek Arsalynk.',
  },
];

export function getSiteNavigationItems(locale?: Locale) {
  return locale === 'id' ? SITE_NAVIGATION_ITEMS_ID : SITE_NAVIGATION_ITEMS_EN;
}

export const SITE_NAVIGATION_ITEMS = SITE_NAVIGATION_ITEMS_EN;

/**
 * Membangun Schema BreadcrumbList terstandar untuk Google Search Console & SERP.
 */
export function buildBreadcrumbJsonLd(
  items: { name: string; url?: string; href?: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const targetUrl = item.url
        ? item.url
        : item.href?.startsWith('http')
        ? item.href
        : `${SITE_URL}${item.href ?? ''}`;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: targetUrl,
      };
    }),
  };
}

/**
 * Membangun Schema SiteNavigationElement khusus untuk memandu Googlebot
 * membentuk tampilan 6-Pack Sitelinks secara terstruktur dan teratur.
 */
export function buildSiteNavigationElementJsonLd(locale?: Locale) {
  const items = getSiteNavigationItems(locale);
  return items.map((item) => ({
    '@type': 'SiteNavigationElement',
    '@id': `${SITE_URL}${item.href}#navigation`,
    name: item.name,
    url: `${SITE_URL}${item.href}`,
    description: item.description,
  }));
}

/**
 * Membangun Schema WebSite lengkap dengan publisher & deklarasi hasPart sitelinks.
 */
export function buildWebSiteJsonLd(locale?: Locale) {
  const items = getSiteNavigationItems(locale);
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BRAND.name,
    alternateName: BRAND.alternateNames,
    description:
      'Arsalynk (PT Sinergi Muda Arsa) provides integrated enterprise technology solutions: custom ERP architecture, deep learning AI, connected IoT ecosystems, and scalable web development. Solusi teknologi enterprise dan software house terpercaya di Indonesia.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: locale === 'id' ? ['id-ID', 'en-US'] : ['en-US', 'id-ID'],
    hasPart: items.map((item) => ({
      '@type': 'WebPage',
      '@id': `${SITE_URL}${item.href}#webpage`,
      name: item.name,
      url: `${SITE_URL}${item.href}`,
      description: item.description,
    })),
  };
}

/**
 * Schema Organisasi & Korporasi Resmi (Knowledge Graph)
 */
export function buildOrganizationJsonLd() {
  return {
    '@type': ['Organization', 'Corporation', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: BRAND.alternateNames,
    url: `${SITE_URL}/`,
    foundingDate: BRAND.foundingDate,
    hasMap: BRAND.addresses[0].hasMap,
    logo: {
      '@type': 'ImageObject',
      '@id': `${SITE_URL}/#logo`,
      url: BRAND.logo,
      contentUrl: BRAND.logo,
      width: 512,
      height: 512,
      caption: BRAND.name,
    },
    image: {
      '@type': 'ImageObject',
      url: BRAND.heroImage,
      width: 1200,
      height: 630,
    },
    description:
      'Arsalynk (PT Sinergi Muda Arsa) is an integrated enterprise technology ecosystem providing custom ERP architecture, deep learning AI, smart IoT telemetry, scalable web development, and strategic digital transformation. Ekosistem solusi teknologi enterprise dan software house terkemuka di Indonesia.',
    address: BRAND.addresses.map(({ geo: _geo, hasMap: _hasMap, ...addr }) => ({
      '@type': 'PostalAddress',
      ...addr,
    })),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BRAND.addresses[0].geo.latitude,
      longitude: BRAND.addresses[0].geo.longitude,
    },
    location: BRAND.addresses.map((addr) => ({
      '@type': 'Place',
      hasMap: addr.hasMap,
      address: {
        '@type': 'PostalAddress',
        streetAddress: addr.streetAddress,
        addressLocality: addr.addressLocality,
        addressRegion: addr.addressRegion,
        postalCode: addr.postalCode,
        addressCountry: addr.addressCountry,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: addr.geo.latitude,
        longitude: addr.geo.longitude,
      },
    })),
    member: BRAND.members.map((m) => ({
      '@type': 'Person',
      name: m.name,
      jobTitle: m.jobTitle,
      url: m.url,
    })),
    telephone: BRAND.phone,
    email: BRAND.email,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BRAND.phone,
        contactType: 'customer service',
        areaServed: 'ID',
        availableLanguage: ['Indonesian', 'English'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:00',
        },
      },
      {
        '@type': 'ContactPoint',
        email: BRAND.email,
        contactType: 'sales',
        areaServed: 'ID',
        availableLanguage: ['Indonesian', 'English'],
      },
    ],
    areaServed: [...BRAND.areaServed],
    serviceType: [...BRAND.serviceType],
    knowsAbout: [...BRAND.knowsAbout],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Arsalynk Enterprise Technology Solutions',
      itemListElement: SOLUTION_SERVICES.slice(0, 8).map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': `${SITE_URL}/our-solution/${service.slug}#service`,
          name: service.title,
          description: service.description,
          url: `${SITE_URL}/our-solution/${service.slug}`,
          provider: { '@id': `${SITE_URL}/#organization` },
        },
      })),
    },
    sameAs: [...BRAND.sameAs],
  };
}
