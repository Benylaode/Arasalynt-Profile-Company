import { SITE_URL } from '@/lib/constants';
import { TEAM_MEMBERS } from '@/lib/team.data';

export const BRAND = {
  name: 'Arsalynk',
  legalName: 'PT Sinergi Muda Arsa',
  tagline: 'Enterprise Technology Solutions & Software House',
  url: SITE_URL,
  alternateNames: [
    'Arsalynk Group',
    'PT Sinergi Muda Arsa',
    'arsalynk.com',
  ],
  phone: '+62-821-3939-569',
  email: 'corporate@arsalynk.com',
  foundingDate: '2024',
  areaServed: ['ID', 'Global'],
  logo: `${SITE_URL}/images/logos/arsalynk-mark-512.png`,
  favicon: `${SITE_URL}/favicon.ico`,
  heroImage: `${SITE_URL}/images/about-us/corporate-profile-hero.webp`,
  social: {
    instagram: 'https://www.instagram.com/arsalynk',
    linkedin: 'https://www.linkedin.com/company/arsalynk-group/',
    facebook: 'https://www.facebook.com/share/1bbYtBuoUd/',
  },
  sameAs: [
    'https://www.instagram.com/arsalynk',
    'https://www.linkedin.com/company/arsalynk-group/',
    'https://www.facebook.com/share/1bbYtBuoUd/',
  ],
  addresses: [
    {
      streetAddress:
        'Menara Rajawali 26th Floor, Jl. DR. Ide Anak Agung Gde Agung',
      addressLocality: 'Jakarta',
      addressRegion: 'DKI Jakarta',
      postalCode: '12950',
      addressCountry: 'ID',
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=Menara+Rajawali+Mega+Kuningan+Jakarta',
      geo: {
        latitude: -6.2269,
        longitude: 106.8266,
      },
    },
    {
      streetAddress:
        'MG Setos 3rd Floor, Jl. Inspeksi, Kembangsari, Semarang Tengah',
      addressLocality: 'Semarang',
      addressRegion: 'Jawa Tengah',
      postalCode: '50133',
      addressCountry: 'ID',
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=MG+Setos+Semarang+Indonesia',
      geo: {
        latitude: -6.9806,
        longitude: 110.4227,
      },
    },
  ],
  members: TEAM_MEMBERS.map((member) => ({
    name: member.name,
    jobTitle: member.role,
    url: `${SITE_URL}/profile/${member.slug}`,
  })),
  serviceType: [
    'Enterprise Resource Planning (ERP)',
    'Custom Software Engineering',
    'Smart IoT & Hardware Telemetry',
    'AI & Data Intelligence Pipelines',
    'Scalable Web Application Development',
    'Digital Transformation Consulting',
  ],
  knowsAbout: [
    'Enterprise Resource Planning (ERP)',
    'Internet of Things (IoT) Integration',
    'Data Analytics & Business Intelligence',
    'Software House & Custom Development',
    'Human Resource Management System (HRMS)',
    'Point of Sale (POS) Systems',
    'Digital Transformation',
    'Strategic Research & Consulting',
    'Digital Media & Creative Production',
  ],
} as const;

export type BrandIdentity = typeof BRAND;
