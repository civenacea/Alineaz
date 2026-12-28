import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { CtaLink } from '@/components/ui/cta-link'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { servicesPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { services } from '@/lib/data/services'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localePath, pick, type Locale } from '@/lib/i18n'
import { cn, containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Expertise — Architecture, Engineering, Construction & Project Management',
    description:
      'Explore ALINEA’s ten integrated disciplines: architectural design, structural and civil engineering, construction management, technical supervision, project management, design coordination, large-scale developments, quality assurance and technical consultancy.',
  },
  fa: {
    title: 'تخصص‌ها — معماری، مهندسی، ساخت و مدیریت پروژه',
    description:
      'ده تخصص یکپارچهٔ آلینیا را بشناسید: طراحی معماری، مهندسی سازه و عمران، مدیریت ساخت، نظارت فنی، مدیریت پروژه، هماهنگی طراحی، پروژه‌های بزرگ‌مقیاس، تضمین کیفیت و مشاورهٔ فنی.',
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
    path: '/services',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/project-aurora-mixed-use.webp',
  })
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const home = localePath(locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.services), path: `/${locale}/services` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        locale={locale}
        eyebrow={t(servicesPageContent.hero.eyebrow)}
        title={t(servicesPageContent.hero.title)}
        lead={t(servicesPageContent.hero.lead)}
        image="/images/project-aurora-mixed-use.webp"
        imageAlt={locale === 'fa' ? 'مفهوم تصویری یک پروژهٔ چندمنظوره در گرگ‌ومیش' : 'Illustrative concept of a mixed-use development at twilight'}
        breadcrumbs={[
          { label: t(ui.nav.home), href: home },
          { label: t(ui.nav.services) },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Service index — alternating editorial rows */}
      <section className="bg-charcoal py-20 sm:py-24 lg:py-28">
        <div className={containerClass()}>
          <div className="border-t border-ivory/10">
            {services.map((service, index) => {
              const flip = index % 2 === 1
              return (
                <article
                  key={service.slug}
                  className="grid gap-8 border-b border-ivory/10 py-12 lg:grid-cols-12 lg:items-center lg:py-16"
                >
                  <Reveal
                    className={cn(
                      'lg:col-span-7',
                      flip ? 'lg:col-start-6 lg:row-start-1' : 'lg:col-start-1',
                    )}
                  >
                    <div className="relative aspect-[16/11] overflow-hidden bg-graphite">
                      <Image
                        src={service.image}
                        alt={t(service.imageAlt)}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover"
                      />
                      <span className="absolute start-5 top-5 inline-flex h-9 items-center border border-ivory/25 bg-obsidian/65 px-3 font-mono text-[10px] tracking-[0.2em] text-ivory backdrop-blur-sm">
                        {service.index}
                      </span>
                    </div>
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    className={cn(
                      'lg:col-span-4',
                      flip ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-9',
                    )}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-stone/75">
                      {locale === 'fa' ? `خدمت ${service.index}` : `Service ${service.index}`}
                    </p>
                    <h2 className="mt-4 font-display text-2xl font-semibold uppercase leading-[1.08] tracking-[-0.015em] text-ivory sm:text-[1.9rem]">
                      {t(service.title)}
                    </h2>
                    <p className="mt-3 font-display text-base font-medium text-stone/80 sm:text-lg">
                      {t(service.tagline)}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-stone/80 sm:text-[0.95rem]">
                      {t(service.excerpt)}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {pick(service.capabilities, locale)
                        .slice(0, 3)
                        .map((capability) => (
                          <li key={capability.title} className="flex items-start gap-3 text-sm text-ivory/85">
                            <span aria-hidden="true" className="mt-[0.65em] h-px w-4 shrink-0 bg-gold" />
                            {capability.title}
                          </li>
                        ))}
                    </ul>

                    <div className="mt-8">
                      <CtaLink href={localePath(locale, `/services/${service.slug}`)} variant="outline-dark">
                        {t(ui.actions.serviceDetails)}
                      </CtaLink>
                    </div>
                  </Reveal>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Delivery principles */}
      <section className="relative isolate overflow-hidden bg-obsidian py-20 text-ivory sm:py-24 lg:py-28">
        <div aria-hidden="true" className="absolute inset-0 bp-grid opacity-50" />
        <TechnicalOverlay className="text-ivory/15" />
        <div className={containerClass('relative z-10')}>
          <SectionHeading
            tone="dark"
            eyebrow={t(servicesPageContent.principles.eyebrow)}
            title={t(servicesPageContent.principles.title)}
            className="max-w-3xl"
          />
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-3">
            {servicesPageContent.principles.items.map((item, index) => (
              <Reveal key={item.index} delay={index * 0.08}>
                <div className="border-t border-ivory/15 pt-5">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-gold">{item.index}</span>
                  <h3 className="mt-5 font-display text-xl font-semibold uppercase leading-tight tracking-[0.01em] text-ivory">
                    {t(item.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/60">{t(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
