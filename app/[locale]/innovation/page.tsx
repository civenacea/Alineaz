import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { InnovationExplorer } from '@/components/innovation/innovation-explorer'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { innovationPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { asLocale, localeMeta, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Innovation — BIM, Parametric Design & Engineering Technology',
    description:
      'The design and engineering technologies practised at ALINEA: building information modeling, parametric and computational design, 3D visualisation, digital coordination, structural analysis, sustainable design and construction quality control.',
  },
  fa: {
    title: 'نوآوری — BIM، طراحی پارامتریک و فناوری مهندسی',
    description:
      'فناوری‌های طراحی و مهندسی در آلینیا: مدل‌سازی اطلاعات ساختمان، طراحی پارامتریک و محاسباتی، تصویرسازی سه‌بعدی، هماهنگی دیجیتال، تحلیل سازه، طراحی پایدار و کنترل کیفیت ساخت.',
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
    path: '/innovation',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/research-alinea.webp',
  })
}

export default async function InnovationPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const isFa = locale === 'fa'
  const home = localePath(locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.innovation), path: `/${locale}/innovation` },
  ]

  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: seo[locale].title,
    description: seo[locale].description,
    url: `${SITE_URL}/${locale}/innovation`,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'ALINEA' },
  }

  return (
    <>
      <JsonLd data={[pageSchema, breadcrumbSchema(crumbs)]} />

      <PageHero
        locale={locale}
        eyebrow={t(innovationPageContent.hero.eyebrow)}
        title={t(innovationPageContent.hero.title)}
        lead={t(innovationPageContent.hero.lead)}
        image="/images/research-alinea.webp"
        imageAlt={t(innovationPageContent.hero.imageAlt)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: home },
          { label: t(ui.nav.innovation) },
        ]}
        breadcrumbLabel={isFa ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      <InnovationExplorer locale={locale} />

      {/* The digital thread */}
      <section className="relative bg-charcoal py-20 sm:py-28 lg:py-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bp-grid-light opacity-70" />
        <div className={containerClass('relative')}>
          <SectionHeading
            eyebrow={t(innovationPageContent.thread.eyebrow)}
            title={t(innovationPageContent.thread.title)}
            className="max-w-3xl"
          />

          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {innovationPageContent.thread.items.map((item, index) => (
              <li key={item.index}>
                <Reveal delay={index * 0.07}>
                  <div className="border-t border-ivory/10 pt-5">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{item.index}</span>
                    <h3 className="mt-5 font-display text-xl font-semibold uppercase leading-tight tracking-[0.01em] text-ivory">
                      {t(item.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone/80">{t(item.text)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
