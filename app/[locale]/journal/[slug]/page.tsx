import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/ui/breadcrumbs'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { ArticleBody } from '@/components/articles/article-body'
import { ArticleCard } from '@/components/articles/article-card'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'
import { articles, getArticle, relatedArticles } from '@/lib/data/articles'
import { getService } from '@/lib/data/services'
import { getProject } from '@/lib/data/projects'
import { ui } from '@/lib/content/ui'
import { articleSchema, breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localePath, locales, pick, type Locale } from '@/lib/i18n'
import { formatDate, formatNumber } from '@/lib/format'
import { containerClass } from '@/lib/utils'

type PageProps = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((article) => ({ locale, slug: article.slug })))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const article = getArticle(slug)
  if (!article) return {}

  return buildMetadata({
    locale,
    path: `/journal/${article.slug}`,
    title: pick(article.title, locale),
    description: pick(article.metaDescription, locale),
    image: article.cover,
    imageAlt: pick(article.coverAlt, locale),
    type: 'article',
    publishedTime: new Date(article.date).toISOString(),
    modifiedTime: new Date(article.date).toISOString(),
  })
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params
  const locale = asLocale(rawLocale)
  const article = getArticle(slug)
  if (!article) notFound()

  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const title = t(article.title)
  const isFa = locale === 'fa'
  const body = pick(article.body, locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.journal), path: `/${locale}/journal` },
    { name: title, path: `/${locale}/journal/${article.slug}` },
  ]

  const headings = body.flatMap((block, index) =>
    block.type === 'h2' ? [{ text: block.text, index }] : [],
  )

  const relatedServices = article.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))

  const relatedProjects = article.projects
    .map((projectSlug) => getProject(projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))

  const related = relatedArticles(article.slug, 3)

  return (
    <>
      <JsonLd data={[articleSchema(article, locale), breadcrumbSchema(crumbs)]} />

      {/* Article hero */}
      <section className="relative isolate overflow-hidden bg-obsidian text-ivory">
        <Image
          src={article.cover}
          alt={t(article.coverAlt)}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/50" />
        <div aria-hidden="true" className="absolute inset-0 bp-grid opacity-40" />
        <TechnicalOverlay className="text-ivory/15" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        />

        <div className={containerClass('relative z-10 pb-16 pt-36 sm:pb-20 sm:pt-44')}>
          <Reveal y={12}>
            <Breadcrumbs
              items={[
                { label: t(ui.nav.home), href: localePath(locale) },
                { label: t(ui.nav.journal), href: localePath(locale, '/journal') },
                { label: title },
              ]}
              label={isFa ? 'مسیر صفحه' : 'Breadcrumb'}
            />
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/60">
              <span className="text-gold">{t(article.category)}</span>
              <span aria-hidden="true" className="size-1 rounded-full bg-gold/70" />
              <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
              <span aria-hidden="true" className="size-1 rounded-full bg-gold/70" />
              <span>
                {formatNumber(article.readingTime, locale)} {t(ui.labels.readingTime)}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1
              className={
                isFa
                  ? 'mt-6 max-w-4xl font-display text-[2rem] font-bold leading-[1.35] text-ivory sm:text-5xl sm:leading-[1.3]'
                  : 'mt-6 max-w-4xl font-display text-[2.2rem] font-semibold uppercase leading-[1] tracking-[-0.025em] text-ivory sm:text-5xl lg:text-[3.75rem] lg:leading-[0.98]'
              }
            >
              {title}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-ivory/70 sm:text-lg">
              {t(article.lead)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Article body */}
      <section className="bg-charcoal py-16 sm:py-20 lg:py-24">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <aside className="order-2 lg:order-1 lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <div className="border-t border-ivory/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/70">
                    {t(ui.labels.published)}
                  </p>
                  <p className="mt-2 text-sm text-ivory">
                    <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
                  </p>
                  <p className="mt-1 text-sm text-stone/80">
                    {formatNumber(article.readingTime, locale)} {t(ui.labels.readingTime)}
                  </p>
                </div>

                {headings.length > 0 && (
                  <nav aria-label={isFa ? 'فهرست مطالب' : 'In this article'} className="mt-8 border-t border-ivory/15 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/70">
                      {isFa ? 'در این مقاله' : 'In this article'}
                    </p>
                    <ol className="mt-3 space-y-2.5">
                      {headings.map(({ text, index }) => (
                        <li key={index}>
                          <a
                            href={`#section-${index}`}
                            className="flex items-start gap-2.5 text-sm leading-snug text-stone/80 transition-colors hover:text-ivory"
                          >
                            <span className="mt-[0.55em] h-px w-3 shrink-0 bg-gold" aria-hidden="true" />
                            {text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                {relatedServices.length > 0 && (
                  <div className="mt-8 border-t border-ivory/15 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/70">
                      {t(ui.labels.relatedServices)}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {relatedServices.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={localePath(locale, `/services/${service.slug}`)}
                            className="group inline-flex items-center gap-2 text-sm text-ivory transition-colors hover:text-ivory"
                          >
                            {t(service.title)}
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

                {relatedProjects.length > 0 && (
                  <div className="mt-8 border-t border-ivory/15 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/70">
                      {t(ui.labels.relatedProjects)}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {relatedProjects.map((project) => (
                        <li key={project.slug}>
                          <Link
                            href={localePath(locale, `/projects/${project.slug}`)}
                            className="group inline-flex items-center gap-2 text-sm text-ivory transition-colors hover:text-ivory"
                          >
                            {t(project.title)}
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
              </div>
            </aside>

            <article className="order-1 max-w-3xl lg:order-2 lg:col-span-7 lg:col-start-5">
              <ArticleBody blocks={body} locale={locale} />
            </article>
          </div>
        </div>
      </section>

      {/* Related articles */}
      <section className="border-t border-ivory/10 bg-charcoal py-20 sm:py-24">
        <div className={containerClass()}>
          <SectionHeading
            eyebrow={t(ui.nav.journal)}
            title={t(ui.labels.relatedArticles)}
            className="max-w-3xl"
          />
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.07} className="h-full">
                <ArticleCard article={item} locale={locale} headingLevel="h3" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
