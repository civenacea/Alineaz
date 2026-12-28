import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink } from '@/components/ui/cta-link'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { ContactBand } from '@/components/sections/contact-band'
import { ProcessTimeline } from '@/components/sections/process-timeline'
import { JsonLd } from '@/components/seo/json-ld'
import { aboutContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { asLocale, localeMeta, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'About ALINEA — Architecture, Engineering & Project Management',
    description:
      'ALINEA is an integrated architecture and engineering organisation. Discover our vision, mission, philosophy, approach and commitment to excellence across every project stage.',
  },
  fa: {
    title: 'دربارهٔ آلینیا — معماری، مهندسی و مدیریت پروژه',
    description:
      'آلینیا مجموعه‌ای یکپارچه از معماری و مهندسی است. چشم‌انداز، مأموریت، فلسفه، رویکرد و تعهد ما به تعالی در همهٔ مراحل پروژه را بشناسید.',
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
    path: '/about',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/studio-collaboration.webp',
  })
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const home = localePath(locale)
  const aboutHref = localePath(locale, '/about')

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.about), path: `/${locale}/about` },
  ]

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: seo[locale].title,
    description: seo[locale].description,
    url: `${SITE_URL}/${locale}/about`,
    inLanguage: localeMeta[locale].htmlLang,
    about: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'ALINEA' },
    isPartOf: { '@id': `${SITE_URL}/#website` },
  }

  return (
    <>
      <JsonLd data={[aboutPageSchema, breadcrumbSchema(crumbs)]} />

      <PageHero
        locale={locale}
        eyebrow={t(aboutContent.hero.eyebrow)}
        title={t(aboutContent.hero.title)}
        lead={t(aboutContent.hero.lead)}
        image="/images/studio-collaboration.webp"
        imageAlt={t(aboutContent.studio.imageAlt)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: home },
          { label: t(ui.nav.about) },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Introduction */}
      <section className="relative bg-charcoal py-20 sm:py-28 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bp-grid-light opacity-70" />
        <div className={containerClass('relative')}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow={t(aboutContent.introHeading.eyebrow)}
                title={t(aboutContent.introHeading.title)}
                className="lg:sticky lg:top-32"
              />
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {pick(aboutContent.intro, locale).map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.06}>
                  <p
                    className={
                      index === 0
                        ? 'font-display text-xl font-medium leading-snug tracking-[-0.01em] text-ivory sm:text-2xl'
                        : 'mt-6 text-base leading-relaxed text-stone/80 sm:text-[1.0625rem]'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
              <Reveal delay={0.14}>
                <div className="mt-9">
                  <CtaLink href={localePath(locale, '/services')} variant="text-dark">
                    {t(ui.actions.viewAllServices)}
                  </CtaLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Brand principle */}
      <section className="border-y border-ivory/10 bg-charcoal py-14 sm:py-16">
        <div className={containerClass('flex flex-col items-center text-center')}>
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone/70">
              {t(aboutContent.statementEyebrow)}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-4xl font-display text-2xl font-semibold uppercase leading-[1.1] tracking-[-0.02em] text-ivory text-balance sm:text-4xl lg:text-[2.9rem]">
              {t(aboutContent.statement)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision, mission, philosophy, approach, commitment */}
      <section className="bg-charcoal py-20 sm:py-28 lg:py-32">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(aboutContent.sectionsHeading.eyebrow)}
            title={t(aboutContent.sectionsHeading.title)}
            className="max-w-3xl"
          />

          <div className="mt-14 border-t border-ivory/10">
            {aboutContent.sections.map((section, index) => (
              <article
                key={section.id}
                id={section.id}
                className="grid scroll-mt-28 gap-6 border-b border-ivory/10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12"
              >
                <Reveal className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-px w-6 bg-gold" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-stone/75">
                      {t(section.label)}
                    </p>
                  </div>
                  <h3 className="mt-4 max-w-lg font-display text-2xl font-semibold uppercase leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[1.85rem]">
                    {t(section.title)}
                  </h3>
                  <span className="mt-5 hidden font-mono text-[10px] tracking-[0.2em] text-ivory/25 lg:block">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </Reveal>
                <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
                  <div className="max-w-2xl space-y-5 text-base leading-relaxed text-stone/80 sm:text-[1.0625rem]">
                    {pick(section.body, locale).map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              </article>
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
            eyebrow={t(aboutContent.process.eyebrow)}
            title={t(aboutContent.process.title)}
            description={t(aboutContent.process.description)}
            className="max-w-3xl"
          />

          <ProcessTimeline locale={locale} />
        </div>
      </section>

      {/* Studio */}
      <section className="bg-charcoal py-20 sm:py-28 lg:py-32">
        <div className={containerClass()}>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                <Image
                  src="/images/studio-models.webp"
                  alt={t(aboutContent.studio.imageAlt)}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-5 lg:col-start-8">
              <SectionHeading
                eyebrow={t(aboutContent.studio.eyebrow)}
                title={t(aboutContent.studio.title)}
                description={t(aboutContent.studio.body)}
              />
              <Reveal delay={0.12}>
                <div className="mt-9">
                  <CtaLink href={localePath(locale, '/team')} variant="outline-dark">
                    {t(ui.actions.viewTeam)}
                  </CtaLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
