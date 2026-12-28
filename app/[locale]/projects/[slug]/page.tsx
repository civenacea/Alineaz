import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { CtaLink } from '@/components/ui/cta-link'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { ProjectCard } from '@/components/projects/project-card'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { getProject, projectCategoryLabel, projects } from '@/lib/data/projects'
import { getService } from '@/lib/data/services'
import { ui } from '@/lib/content/ui'
import { absoluteUrl, breadcrumbSchema, buildMetadata, organizationId } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { asLocale, localeMeta, localePath, locales, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const project = getProject(slug)
  if (!project) return {}

  const seo = pick(project.seo, locale)

  return buildMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: seo.title,
    description: seo.description,
    image: project.image,
    imageAlt: pick(project.imageAlt, locale),
  })
}

function DetailBlock({
  index,
  title,
  paragraphs,
}: {
  index: string
  title: string
  paragraphs: string[]
}) {
  return (
    <Reveal className="mt-14 first:mt-0">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[10px] tracking-[0.2em] text-stone/60">{index}</span>
        <h2 className="font-display text-2xl font-semibold uppercase leading-[1.1] tracking-[-0.015em] text-ivory sm:text-[1.75rem]">
          {title}
        </h2>
      </div>
      <span aria-hidden="true" className="mt-4 block h-px w-10 bg-gold" />
      <div className="mt-5 max-w-2xl space-y-5 text-base leading-relaxed text-stone/80 sm:text-[1.0625rem]">
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>{paragraph}</p>
        ))}
      </div>
    </Reveal>
  )
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const project = getProject(slug)
  if (!project) notFound()

  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const title = t(project.title)
  const category = projectCategoryLabel(project.category, locale)
  const isFa = locale === 'fa'

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.projects), path: `/${locale}/projects` },
    { name: title, path: `/${locale}/projects/${project.slug}` },
  ]

  const servicesInvolved = project.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .sort(
      (a, b) =>
        b.services.filter((service) => project.services.includes(service)).length -
        a.services.filter((service) => project.services.includes(service)).length,
    )
    .slice(0, 2)

  const gallery = [{ src: project.image, alt: project.imageAlt }, ...project.gallery]

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${absoluteUrl(`/${locale}/projects/${project.slug}`)}#concept`,
    name: title,
    alternateName: pick(project.title, locale === 'en' ? 'fa' : 'en'),
    description: t(project.summary),
    genre: category,
    inLanguage: localeMeta[locale].htmlLang,
    url: absoluteUrl(`/${locale}/projects/${project.slug}`),
    image: [absoluteUrl(project.image)],
    creator: { '@id': organizationId(), '@type': 'Organization', name: 'ALINEA' },
    publisher: { '@id': organizationId(), '@type': 'Organization', name: 'ALINEA' },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    creativeWorkStatus: isFa ? 'پروژهٔ مفهومی' : 'Concept project (illustrative, not built)',
    disambiguatingDescription: isFa
      ? 'این یک پروژهٔ مفهومی تصویری است و سفارش اجراشده یا کار موکل آلینیا نیست.'
      : 'This is an illustrative concept project. It is not a completed commission or client work.',
  }

  return (
    <>
      <JsonLd data={[projectSchema, breadcrumbSchema(crumbs)]} />

      {/* Full-width cinematic project hero */}
      <section className="relative isolate overflow-hidden bg-obsidian text-ivory">
        <Image
          src={project.image}
          alt={t(project.imageAlt)}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/35" />
        <div aria-hidden="true" className="absolute inset-0 bp-grid opacity-40" />
        <TechnicalOverlay className="text-ivory/20" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />

        <div className={containerClass('relative z-10 flex min-h-[78vh] flex-col justify-end pb-14 pt-40 sm:min-h-[82vh] sm:pb-16 sm:pt-48')}>
          <Reveal y={12}>
            <Breadcrumbs
              items={[
                { label: t(ui.nav.home), href: localePath(locale) },
                { label: t(ui.nav.projects), href: localePath(locale, '/projects') },
                { label: title },
              ]}
              label={isFa ? 'مسیر صفحه' : 'Breadcrumb'}
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="inline-flex items-center gap-2 border border-gold/50 bg-obsidian/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
                {t(ui.labels.conceptProject)}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/70">
                {category} · {t(project.location)}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1
              className={
                isFa
                  ? 'mt-5 max-w-5xl font-display text-[2.2rem] font-bold leading-[1.25] text-ivory sm:text-5xl lg:text-6xl'
                  : 'mt-5 max-w-5xl font-display text-[2.4rem] font-semibold uppercase leading-[0.97] tracking-[-0.025em] text-ivory sm:text-6xl lg:text-7xl'
              }
            >
              {title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/70 sm:text-lg">
              {t(project.summary)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Narrative + specifications */}
      <section className="bg-charcoal py-20 sm:py-24 lg:py-28">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <DetailBlock
                index="01"
                title={t(ui.labels.overview)}
                paragraphs={pick(project.overview, locale)}
              />
              <DetailBlock
                index="02"
                title={t(ui.labels.conceptTitle)}
                paragraphs={pick(project.concept, locale)}
              />
              <DetailBlock
                index="03"
                title={t(ui.labels.engineeringTitle)}
                paragraphs={pick(project.engineering, locale)}
              />
              <DetailBlock
                index="04"
                title={t(ui.labels.developmentTitle)}
                paragraphs={pick(project.development, locale)}
              />

              <Reveal className="mt-14">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-stone/60">05</span>
                  <h2 className="font-display text-2xl font-semibold uppercase leading-[1.1] tracking-[-0.015em] text-ivory sm:text-[1.75rem]">
                    {t(ui.labels.highlightsTitle)}
                  </h2>
                </div>
                <ul className="mt-6 max-w-2xl border-t border-ivory/10">
                  {pick(project.highlights, locale).map((highlight, index) => (
                    <li
                      key={highlight}
                      className="flex items-baseline gap-4 border-b border-ivory/10 py-4 text-sm leading-relaxed text-stone/80 sm:text-[0.95rem]"
                    >
                      <span className="font-mono text-[10px] tracking-[0.16em] text-stone/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28">
                <div className="border border-ivory/12 bg-charcoal">
                  <div className="flex items-center justify-between gap-3 border-b border-ivory/10 px-6 py-5">
                    <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone/80">
                      {t(ui.labels.specificationsTitle)}
                    </h2>
                    <span className="shrink-0 border border-ivory/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ivory">
                      {t(ui.labels.conceptProject)}
                    </span>
                  </div>
                  <dl className="px-6 py-2">
                    {pick(project.specs, locale).map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-12 gap-3 border-b border-ivory/10 py-3.5 last:border-b-0"
                      >
                        <dt className="col-span-5 font-mono text-[10px] uppercase tracking-[0.1em] text-stone/70">
                          {spec.label}
                        </dt>
                        <dd className="col-span-7 text-sm leading-snug text-ivory">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {servicesInvolved.length > 0 && (
                  <div className="mt-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                      {t(ui.labels.servicesInvolved)}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {servicesInvolved.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={localePath(locale, `/services/${service.slug}`)}
                            className="group inline-flex items-center gap-2 text-sm text-ivory transition-colors hover:text-ivory"
                          >
                            {pick(service.title, locale)}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-3.5 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8">
                  <CtaLink href={localePath(locale, '/contact')} variant="ink" className="w-full">
                    {t(ui.actions.startProject)}
                  </CtaLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-y border-ivory/10 bg-charcoal py-20 sm:py-24">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(ui.labels.conceptProject)}
            title={t(ui.labels.galleryTitle)}
            description={t(ui.labels.conceptShortNotice)}
            className="max-w-3xl"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {gallery.map((item, index) => (
              <Reveal
                key={item.src + index}
                className={index === 0 ? 'md:col-span-2' : undefined}
                delay={index * 0.06}
              >
                <figure>
                  <div
                    className={
                      index === 0
                        ? 'relative aspect-[16/8] overflow-hidden bg-graphite'
                        : 'relative aspect-[16/10] overflow-hidden bg-graphite'
                    }
                  >
                    <Image
                      src={item.src}
                      alt={t(item.alt)}
                      fill
                      sizes={index === 0 ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-stone/70">
                    <span aria-hidden="true" className="h-px w-5 bg-gold" />
                    {t(ui.labels.illustrativeImagery)} · {String(index + 1).padStart(2, '0')}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Related concepts */}
      <section className="bg-charcoal py-20 sm:py-24">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(ui.nav.projects)}
            title={t(ui.labels.relatedProjects)}
            className="max-w-3xl"
          />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {relatedProjects.map((related, index) => (
              <Reveal key={related.slug} delay={index * 0.08}>
                <ProjectCard project={related} locale={locale} aspect="landscape" withSummary headingLevel="h3" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
