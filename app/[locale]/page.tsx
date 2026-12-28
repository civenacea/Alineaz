import type { Metadata } from 'next'
import { CinematicIntro } from '@/components/intro/cinematic-intro'
import { Hero } from '@/components/home/hero'
import { Philosophy } from '@/components/home/philosophy'
import { FeaturedWork } from '@/components/home/featured-work'
import { Expertise } from '@/components/home/expertise'
import { Process } from '@/components/home/process'
import { StudioTeaser } from '@/components/home/studio-teaser'
import { Research } from '@/components/home/research'
import { JournalTeaser } from '@/components/home/journal-teaser'
import { ContactBand } from '@/components/sections/contact-band'
import { buildMetadata } from '@/lib/seo'
import { asLocale } from '@/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const locale = asLocale((await params).locale)

  const copy =
    locale === 'fa'
      ? {
          title: 'آلینیا — معماری. مهندسی. فراتر.',
          description:
            'آلینیا یک مجموعهٔ بین‌المللی معماری و مهندسی است که ایده‌های بلندپروازانه را به محیط‌های ساخته‌شدهٔ معنادار تبدیل می‌کند — از ساختمان‌های شاخص تا پروژه‌های بزرگ‌مقیاس.',
        }
      : {
          title: 'ALINEA — Architecture. Engineering. Beyond.',
          description:
            'ALINEA is an international architecture and engineering practice transforming ambitious ideas into meaningful built environments — from landmark buildings to large-scale developments.',
        }

  return buildMetadata({
    locale,
    path: '',
    title: copy.title,
    description: copy.description,
    absoluteTitle: true,
    imageAlt: 'ALINEA — We design what comes next.',
  })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)

  return (
    <>
      <CinematicIntro locale={locale} />
      <Hero locale={locale} />
      <FeaturedWork locale={locale} />
      <Philosophy locale={locale} />
      <Expertise locale={locale} />
      <Process locale={locale} />
      <Research locale={locale} />
      <StudioTeaser locale={locale} />
      <JournalTeaser locale={locale} />
      <ContactBand locale={locale} />
    </>
  )
}
