import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/motion/reveal'
import { ProjectsExplorer } from '@/components/projects/projects-explorer'
import { ContactBand } from '@/components/sections/contact-band'
import { JsonLd } from '@/components/seo/json-ld'
import { projectsPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Projects — Illustrative Architecture & Engineering Concepts',
    description:
      'Explore ALINEA’s illustrative concept projects across residential, commercial, high-rise, mixed-use, urban development and cultural and institutional sectors.',
  },
  fa: {
    title: 'پروژه‌ها — مفاهیم تصویری معماری و مهندسی',
    description:
      'مفاهیم تصویری آلینیا در حوزه‌های مسکونی، تجاری، برج، چندمنظوره، توسعهٔ شهری و فرهنگی و نهادی را مرور کنید.',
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
    path: '/projects',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/project-danube-urban-masterplan.webp',
  })
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.projects), path: `/${locale}/projects` },
  ]

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <PageHero
        locale={locale}
        eyebrow={t(projectsPageContent.hero.eyebrow)}
        title={t(projectsPageContent.hero.title)}
        lead={t(projectsPageContent.hero.lead)}
        image="/images/project-danube-urban-masterplan.webp"
        imageAlt={
          locale === 'fa'
            ? 'نمای هوایی مفهومی از یک محلهٔ شهری برنامه‌ریزی‌شده در ساحل رود'
            : 'Aerial illustrative concept of a planned waterfront urban district'
        }
        breadcrumbs={[
          { label: t(ui.nav.home), href: localePath(locale) },
          { label: t(ui.nav.projects) },
        ]}
        breadcrumbLabel={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}
      >
        <div className="mt-10 flex max-w-3xl items-start gap-4 border border-ivory/15 bg-obsidian/40 p-5 backdrop-blur-sm sm:p-6">
          <span aria-hidden="true" className="mt-0.5 inline-flex h-7 shrink-0 items-center border border-gold/50 px-2 font-mono text-[9px] uppercase tracking-[0.18em] text-gold">
            {t(ui.labels.conceptProject)}
          </span>
          <p className="text-sm leading-relaxed text-ivory/70">{t(ui.labels.conceptNotice)}</p>
        </div>
      </PageHero>

      <section className="bg-charcoal py-16 sm:py-20 lg:py-24">
        <div className={containerClass()}>
          <Reveal>
            <ProjectsExplorer locale={locale} />
          </Reveal>
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  )
}
