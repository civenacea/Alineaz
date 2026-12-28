import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/ui/page-hero'
import { SectionHeading } from '@/components/ui/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { ProjectCard } from '@/components/projects/project-card'
import { ArticleCard } from '@/components/articles/article-card'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { getService, services } from '@/lib/data/services'
import { getProject } from '@/lib/data/projects'
import { getArticle } from '@/lib/data/articles'
import { ui } from '@/lib/content/ui'
import { breadcrumbSchema, buildMetadata, serviceSchema } from '@/lib/seo'
import { asLocale, locales, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => services.map((service) => ({ locale, slug: service.slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const service = getService(slug)
  if (!service) return {}

  const seo = pick(service.seo, locale)

  return buildMetadata({
    locale,
    path: `/services/${service.slug}`,
    title: seo.title,
    description: seo.description,
    image: service.image,
    imageAlt: pick(service.imageAlt, locale),
  })
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const service = getService(slug)
  if (!service) notFound()

  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const title = t(service.title)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.services), path: `/${locale}/services` },
    { name: title, path: `/${locale}/services/${service.slug}` },
  ]

  const relatedProjects = service.relatedProjects
    .map((projectSlug) => getProject(projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))
  const relatedArticles = service.relatedArticles
    .map((articleSlug) => getArticle(articleSlug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article))

  const capabilities = pick(service.capabilities, locale)
  const deliverables = pick(service.deliverables, locale)

  return (
    <>
      <JsonLd data={[serviceSchema(service, locale), breadcrumbSchema(crumbs)]} />

      <PageHero
        locale={locale}
        eyebrow={`${t(ui.nav.services)} · ${service.index}`}
        title={title}
        lead={t(service.tagline)}
        image={service.image}
        imageAlt={t(service.imageAlt)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: localePath(locale) },
          { label: t(ui.nav.services), href: localePath(locale, '/services') },
          { label: title },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      />

      {/* Overview + capabilities */}
      <section className="bg-charcoal py-20 sm:py-24 lg:py-28">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <p
                  aria-hidden="true"
                  className="font-display text-[5.5rem] font-semibold leading-none tracking-[-0.04em] text-ivory/12"
                >
                  {service.index}
                </p>
                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.26em] text-stone/75">
                  {t(ui.labels.overview)}
                </p>
                <h2 className="mt-4 font-display text-2xl font-semibold uppercase leading-[1.12] tracking-[-0.01em] text-ivory">
                  {t(service.tagline)}
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone/80">
                  {t(service.excerpt)}
                </p>

                <div className="mt-8 border-t border-ivory/10 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/75">
                    {t(ui.labels.relatedProjects)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {relatedProjects.map((project) => (
                      <span
                        key={project.slug}
                        className="border border-ivory/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-stone/80"
                      >
                        {t(project.title)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              <div className="prose-alinea max-w-2xl">
                {pick(service.overview, locale).map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'text-lg leading-relaxed text-stone/80 sm:text-xl sm:leading-relaxed' : undefined}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-16">
                <SectionHeading eyebrow={`${service.index} / ${locale === 'fa' ? 'خدمات' : 'Scope'}`} title={t(ui.labels.capabilities)} as="h2" />
                <ul className="mt-8 border-t border-ivory/10">
                  {capabilities.map((capability) => (
                    <li
                      key={capability.title}
                      className="grid gap-2 border-b border-ivory/10 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <h3 className="font-display text-base font-semibold uppercase leading-snug tracking-[0.01em] text-ivory sm:col-span-4">
                        {capability.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-stone/80 sm:col-span-8 sm:text-[0.95rem]">
                        {capability.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="border-y border-ivory/10 bg-charcoal py-20 sm:py-24">
        <div className={containerClass()}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow={locale === 'fa' ? 'آنچه تحویل می‌دهیم' : 'What you receive'}
                title={t(ui.labels.deliverables)}
              />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
                {deliverables.map((item, index) => (
                  <Reveal key={item} delay={(index % 2) * 0.06}>
                    <li className="flex items-baseline gap-4 border-b border-ivory/10 py-4 text-sm text-ivory">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-stone/60">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {relatedProjects.length > 0 && (
        <section className="bg-charcoal py-20 sm:py-24">
          <div className={containerClass()}>
            <SectionHeading
              eyebrow={t(ui.labels.conceptProject)}
              title={t(ui.labels.relatedProjects)}
              description={t(ui.labels.conceptShortNotice)}
              className="max-w-3xl"
            />
            <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {relatedProjects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.08}>
                  <ProjectCard project={project} locale={locale} aspect="landscape" withSummary headingLevel="h3" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-ivory/10 bg-charcoal py-20 sm:py-24">
          <div className={containerClass()}>
            <SectionHeading
              eyebrow={t(ui.nav.journal)}
              title={t(ui.labels.relatedArticles)}
              className="max-w-3xl"
            />
            <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {relatedArticles.map((article, index) => (
                <Reveal key={article.slug} delay={index * 0.08} className="h-full">
                  <ArticleCard article={article} locale={locale} headingLevel="h3" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactBand locale={locale} />
    </>
  )
}
