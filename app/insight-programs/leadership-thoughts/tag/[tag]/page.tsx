import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/seo/JsonLd';
import { SITE_NAME, SITE_URL } from '@/lib/constants';
import { getServerLocale, buildLocalizedAlternates } from '@/lib/i18n/server';
import { getLocalizedLeadershipThought } from '@/lib/i18n/localized-data';
import {
  getAllLeadershipThoughtTags,
  getLeadershipThoughtsByTagSlug,
} from '@/lib/seo/tags';

type PageProps = {
  params: Promise<{ tag: string }>;
};

export function generateStaticParams() {
  return getAllLeadershipThoughtTags().map(({ slug }) => ({ tag: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const locale = await getServerLocale();
  const { label, articles } = getLeadershipThoughtsByTagSlug(tag);

  if (articles.length === 0) {
    return {
      title: locale === 'id' ? 'Topik Tidak Ditemukan' : 'Topic Not Found',
      robots: { index: false, follow: false },
    };
  }

  const isId = locale === 'id';
  const pathname = `/insight-programs/leadership-thoughts/tag/${tag}`;
  const alternates = buildLocalizedAlternates(pathname, locale);
  const title = isId
    ? `Topik: ${label} — Pemikiran Kepemimpinan`
    : `Topic: ${label} — Leadership Thoughts`;
  const description = isId
    ? `Kumpulan pemikiran kepemimpinan dan esai strategis Arsalynk seputar ${label}.`
    : `Curated Arsalynk executive leadership thoughts and strategic essays on ${label}.`;

  return {
    title,
    description,
    alternates,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: alternates.canonical,
      locale: isId ? 'id_ID' : 'en_US',
    },
  };
}

export default async function LeadershipThoughtTagPage({ params }: PageProps) {
  const { tag } = await params;
  const locale = await getServerLocale();
  const isId = locale === 'id';
  const { label, articles } = getLeadershipThoughtsByTagSlug(tag);

  if (articles.length === 0) {
    notFound();
  }

  const localizedArticles = articles.map(
    (a) => getLocalizedLeadershipThought(a.slug, locale) ?? a
  );
  const allTags = getAllLeadershipThoughtTags();

  const prefix = isId ? '/id' : '';
  const homeUrl = isId ? `${SITE_URL}/id` : `${SITE_URL}/`;
  const pageUrl = `${SITE_URL}${prefix}/insight-programs/leadership-thoughts/tag/${tag}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isId ? 'Beranda' : 'Home', item: homeUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: isId ? 'Wawasan & Program' : 'Insight & Programs',
            item: `${SITE_URL}${prefix}/insight-programs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isId ? 'Pemikiran Kepemimpinan' : 'Leadership Thoughts',
            item: `${SITE_URL}${prefix}/insight-programs/leadership-thoughts`,
          },
          { '@type': 'ListItem', position: 4, name: label, item: pageUrl },
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${label} | ${SITE_NAME}`,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        inLanguage: isId ? 'id-ID' : 'en-US',
      },
    ],
  };

  return (
    <main className="min-h-screen w-full bg-[#F7F7F7] pt-[120px] pb-[96px] text-[#101010]">
      <JsonLd id={`tag-schema-${tag}`} data={schema} />
      <div className="site-shell">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#6A6A6A]">
          <Link href="/" className="hover:text-[#1A3E9E]">
            {isId ? 'Beranda' : 'Home'}
          </Link>
          <span>/</span>
          <Link href="/insight-programs" className="hover:text-[#1A3E9E]">
            {isId ? 'Wawasan & Program' : 'Insight & Programs'}
          </Link>
          <span>/</span>
          <Link href="/insight-programs/leadership-thoughts" className="hover:text-[#1A3E9E]">
            {isId ? 'Pemikiran Kepemimpinan' : 'Leadership Thoughts'}
          </Link>
          <span>/</span>
          <span className="font-medium text-[#101010]">{label}</span>
        </nav>

        <h1 className="font-heading text-[clamp(36px,4vw,64px)] font-medium leading-[1.08] tracking-[-0.02em] text-[#101010]">
          {label}
        </h1>
        <p className="mt-4 max-w-[680px] text-[16px] leading-[1.6] text-[#525252]">
          {isId
            ? `Artikel dan perspektif eksekutif Arsalynk terkait topik ${label}.`
            : `Arsalynk executive essays and strategic perspectives on ${label}.`}
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {localizedArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/insight-programs/leadership-thoughts/${article.slug}`}
              className="group flex flex-col justify-between rounded-[14px] border border-black/[0.08] bg-white p-6 no-underline transition-all hover:-translate-y-0.5 hover:border-[#1A3E9E]/30 hover:shadow-md"
            >
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A3E9E]">
                  {article.category}
                </span>
                <h2 className="mt-3 font-heading text-[22px] font-medium leading-[1.25] text-[#101010] group-hover:text-[#1A3E9E]">
                  {article.title}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#5C5C5C]">
                  {article.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-[12px] text-[#7A7A7A]">
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-16 border-t border-black/10 pt-8">
          <h2 className="font-heading text-[20px] font-medium text-[#101010]">
            {isId ? 'Jelajahi Topik Lainnya' : 'Explore Other Topics'}
          </h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {allTags.map((t) => (
              <Link
                key={t.slug}
                href={`/insight-programs/leadership-thoughts/tag/${t.slug}`}
                className={`rounded-full border px-4 py-1.5 text-[12px] font-medium no-underline transition-colors ${
                  t.slug === tag
                    ? 'border-[#1A3E9E] bg-[#1A3E9E] text-white'
                    : 'border-black/15 bg-white text-[#3D3D3D] hover:border-[#1A3E9E] hover:text-[#1A3E9E]'
                }`}
              >
                {t.label} ({t.count})
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
