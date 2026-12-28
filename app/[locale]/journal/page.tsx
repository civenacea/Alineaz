import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { ArticleCard } from '@/components/articles/article-card'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { journalPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { articles } from '@/lib/data/articles'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Insights & Journal — Architecture, Engineering & Construction',
    description:
      'Original articles from ALINEA on contemporary architecture, integrated project delivery, BIM, high-rise structural engineering, sustainability and technical supervision.',
  },
  fa: {
    title: 'بینش‌ها و مجله — معماری، مهندسی و ساخت‌وساز',
    description:
      'مقالاتی از آلینیا دربارهٔ معماری معاصر، تحویل یکپارچهٔ پروژه، BIM، مهندسی سازهٔ برج‌ها، پایداری و نظارت فنی.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const locale = asLocale((await params).locale)
  return buildMetadata({
    locale,
    path: '/journal',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/article-sustainability.webp',
  })
}

export default async function JournalPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const [featured, ...rest] = articles

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.journal), path: `/${locale}/journal` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        locale={locale}
        eyebrow={t(journalPageContent.hero.eyebrow)}
        title={t(journalPageContent.hero.title)}
        lead={t(journalPageContent.hero.lead)}
        image="/images/article-sustainability.webp"
        imageAlt={
          locale === 'fa'
            ? 'ساختمانی معاصر با سازهٔ چوبی و تراس‌های پرگیاه در نور ملایم روز'
            : 'A contemporary timber and glass building with planted terraces in soft daylight'
        }
        breadcrumbs={[
          { label: t(ui.nav.home), href: localePath(locale) },
          { label: t(ui.nav.journal) },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Featured article */}
      <section className="bg-charcoal py-16 sm:py-20 lg:py-24">
        <div className={containerClass()}>
          <Reveal>
            <div className="border-b border-ivory/10 pb-16">
              <p className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-stone/75">
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                {locale === 'fa' ? 'مقالهٔ برگزیده' : 'Featured article'}
              </p>
              <ArticleCard
                article={featured}
                locale={locale}
                orientation="horizontal"
                showLead
                headingLevel="h2"
                className="lg:gap-14"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* All articles */}
      <section className="bg-charcoal pb-20 sm:pb-24 lg:pb-28">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(journalPageContent.latest.eyebrow)}
            title={t(journalPageContent.latest.title)}
            as="h2"
          />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 0.07} className="h-full">
                <ArticleCard article={article} locale={locale} headingLevel="h3" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
