import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { teamPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { teamRoles } from '@/lib/data/team'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'The Studio & Team — Architecture, Engineering & Project Leadership',
    description:
      'Inside ALINEA’s collaborative studio: the leadership and specialist roles — architects, structural engineers, construction directors, supervisors and BIM specialists — that carry every project.',
  },
  fa: {
    title: 'استودیو و تیم — معماری، مهندسی و رهبری پروژه',
    description:
      'درون استودیوی مشارکتی آلینیا: نقش‌های رهبری و تخصصی — معماران، مهندسان سازه، مدیران ساخت، ناظران و متخصصان BIM — که هر پروژه را پیش می‌برند.',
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
    path: '/team',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/studio-collaboration.webp',
  })
}

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.team), path: `/${locale}/team` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        locale={locale}
        eyebrow={t(teamPageContent.hero.eyebrow)}
        title={t(teamPageContent.hero.title)}
        lead={t(teamPageContent.hero.lead)}
        image="/images/studio-collaboration.webp"
        imageAlt={t(teamPageContent.atmosphere.images.collaboration)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: localePath(locale) },
          { label: t(ui.nav.team) },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Studio atmosphere */}
      <section className="bg-charcoal py-20 sm:py-28">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
            <Reveal className="lg:col-span-7">
              <div className="relative">
                <div className="relative aspect-[4/3] overflow-hidden bg-graphite">
                  <Image
                    src="/images/studio-collaboration.webp"
                    alt={t(teamPageContent.atmosphere.images.collaboration)}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative -mt-20 ms-auto me-4 w-3/5 border-[6px] border-charcoal bg-graphite sm:w-1/2 lg:me-8">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src="/images/studio-models.webp"
                      alt={t(teamPageContent.atmosphere.images.models)}
                      fill
                      sizes="(min-width: 1024px) 30vw, 60vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-4 lg:col-start-9">
              <SectionHeading
                eyebrow={t(teamPageContent.atmosphere.eyebrow)}
                title={t(teamPageContent.atmosphere.title)}
              />
              <div className="mt-7 space-y-5 text-base leading-relaxed text-stone/80">
                {pick(teamPageContent.atmosphere.body, locale).map((paragraph, index) => (
                  <Reveal key={index} delay={0.06}>
                    <p>{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="border-y border-ivory/10 bg-charcoal py-20 sm:py-24 lg:py-28">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(teamPageContent.roles.eyebrow)}
            title={t(teamPageContent.roles.title)}
            description={t(teamPageContent.roles.description)}
            className="max-w-4xl"
          />

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {teamRoles.map((role, index) => (
              <li key={role.id} className="h-full">
                <Reveal delay={(index % 4) * 0.07} className="h-full">
                  <article className="flex h-full flex-col border border-ivory/10 bg-charcoal p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone/70">
                        {t(role.discipline)}
                      </p>
                      <span aria-hidden="true" className="h-px w-5 bg-gold" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold uppercase leading-[1.12] tracking-[-0.005em] text-ivory">
                      {t(role.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone/80">{t(role.description)}</p>

                    <ul className="mt-5 space-y-2">
                      {pick(role.focus, locale).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[13px] text-ivory/80">
                          <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-auto pt-6">
                      <span className="block border-t border-dashed border-ivory/20 pt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-stone/60">
                        {t(teamPageContent.roles.placeholder)}
                      </span>
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
