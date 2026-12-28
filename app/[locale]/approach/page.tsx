import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { ProcessTimeline } from '@/components/sections/process-timeline'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { approachPageContent, processContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { asLocale, localeMeta, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Our Approach — Integrated Architecture & Engineering Delivery',
    description:
      'How ALINEA works: one accountable team, one shared digital model and one standard of care — from vision and concept through engineering, delivery and legacy.',
  },
  fa: {
    title: 'رویکرد ما — تحویل یکپارچهٔ معماری و مهندسی',
    description:
      'آلینیا چگونه کار می‌کند: یک تیم پاسخ‌گو، یک مدل دیجیتال مشترک و یک استاندارد مراقبت — از چشم‌انداز و ایده تا مهندسی، تحویل و میراث.',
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
    path: '/approach',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/research-alinea.webp',
  })
}

export default async function ApproachPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const isFa = locale === 'fa'
  const home = localePath(locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.approach), path: `/${locale}/approach` },
  ]

  const approachPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: seo[locale].title,
    description: seo[locale].description,
    url: `${SITE_URL}/${locale}/approach`,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'ALINEA' },
  }

  return (
    <>
      <JsonLd data={[approachPageSchema, breadcrumbSchema(crumbs)]} />

      <PageHero
        locale={locale}
        eyebrow={t(approachPageContent.hero.eyebrow)}
        title={t(approachPageContent.hero.title)}
        lead={t(approachPageContent.hero.lead)}
        image="/images/research-alinea.webp"
        imageAlt={t(approachPageContent.hero.imageAlt)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: home },
          { label: t(ui.nav.approach) },
        ]}
        breadcrumbLabel={isFa ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Principles */}
      <section className="relative bg-charcoal py-20 sm:py-28 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bp-grid-light opacity-70" />
        <div className={containerClass('relative')}>
          <SectionHeading
            eyebrow={t(approachPageContent.principles.eyebrow)}
            title={t(approachPageContent.principles.title)}
            description={t(approachPageContent.principles.lead)}
            className="max-w-3xl"
          />

          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {approachPageContent.principles.items.map((item, index) => (
              <Reveal key={item.index} delay={index * 0.07}>
                <div className="border-t border-ivory/10 pt-5">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{item.index}</span>
                  <h3 className="mt-5 font-display text-lg font-semibold uppercase leading-tight tracking-[0.01em] text-ivory">
                    {t(item.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone/80">{t(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative isolate overflow-hidden bg-obsidian py-20 text-ivory sm:py-28 lg:py-32">
        <div aria-hidden="true" className="absolute inset-0 bp-grid opacity-50" />
        <TechnicalOverlay className="text-ivory/15" />
        <div className={containerClass('relative z-10')}>
          <SectionHeading
            tone="dark"
            eyebrow={t(processContent.eyebrow)}
            title={t(processContent.title)}
            description={t(processContent.description)}
            className="max-w-3xl"
          />
          <ProcessTimeline locale={locale} />
        </div>
      </section>

      {/* One shared model */}
      <section className="bg-charcoal py-20 sm:py-28 lg:py-32">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={t(approachPageContent.collaboration.eyebrow)}
                title={t(approachPageContent.collaboration.title)}
              />
              <div className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-stone/80 sm:text-[1.0625rem]">
                {pick(approachPageContent.collaboration.body, locale).map((paragraph) => (
                  <Reveal key={paragraph} delay={0.06}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <figure>
                <div className="sheet-marks relative aspect-[4/3] overflow-hidden bg-graphite text-ivory">
                  <Image
                    src="/images/studio-models.webp"
                    alt={t(approachPageContent.collaboration.imageAlt)}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent"
                  />
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-6 font-mono text-[10px] uppercase tracking-[0.2em] text-stone/70">
                  <span>{t(approachPageContent.collaboration.caption)}</span>
                  <span aria-hidden="true" className="shrink-0 text-gold">
                    A—03
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
