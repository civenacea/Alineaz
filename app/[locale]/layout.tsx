import type { Metadata, Viewport } from 'next'
import { Archivo, Manrope, Vazirmatn } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '../globals.css'
import { SiteHeader } from '@/components/layout/site-header'
import { SiteFooter } from '@/components/layout/site-footer'
import { FloatingContact } from '@/components/layout/floating-contact'
import { JsonLd } from '@/components/seo/json-ld'
import { GoogleAnalytics } from '@/components/seo/analytics'
import {
  absoluteUrl,
  languageAlternates,
  organizationSchema,
  websiteSchema,
} from '@/lib/seo'
import { SITE_URL } from '@/lib/site'
import { asLocale, localeMeta, locales, type Locale } from '@/lib/i18n'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazirmatn', display: 'swap' })

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const dynamicParams = false

const homeMeta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'ALINEA — Architecture. Engineering. Beyond.',
    description:
      'ALINEA is an international architecture and engineering practice transforming ambitious ideas into meaningful built environments — from landmark buildings to large-scale developments.',
  },
  fa: {
    title: 'آلینیا — معماری. مهندسی. فراتر.',
    description:
      'آلینیا مجموعه‌ای بین‌المللی در حوزهٔ معماری و مهندسی است که ایده‌های بلندپروازانه را به محیط‌های ساخته‌شدهٔ معنادار تبدیل می‌کند؛ از ساختمان‌های شاخص تا پروژه‌های بزرگ‌مقیاس.',
  },
}

const keywords = [
  'ALINEA',
  'ALINEA Architecture',
  'ALINEA Engineering',
  'ALINEA Construction',
  'ALINEA International',
  'ALINEA Project Management',
  'International Architecture Company',
  'Architectural Design and Engineering',
  'Construction Project Management',
  'High-Rise Building Engineering',
  'Large-Scale Construction Projects',
  'Technical Supervision',
  'Residential Development',
  'Structural Engineering',
  'شرکت آلینیا',
  'آلینیا معماری و مهندسی',
  'شرکت طراحی و اجرای ساختمان',
  'شرکت مدیریت پروژه های عمرانی',
  'طراحی و نظارت پروژه های ساختمانی',
  'انبوه سازی و پروژه های بزرگ ساختمانی',
]

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const locale = asLocale((await params).locale)
  const copy = homeMeta[locale]
  const otherLocale: Locale = locale === 'en' ? 'fa' : 'en'

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: copy.title,
      template: '%s | ALINEA',
    },
    description: copy.description,
    applicationName: 'ALINEA',
    authors: [{ name: 'ALINEA', url: SITE_URL }],
    creator: 'ALINEA',
    publisher: 'ALINEA',
    keywords,
    category: 'architecture',
    alternates: {
      canonical: absoluteUrl(`/${locale}`),
      languages: languageAlternates(''),
    },
    openGraph: {
      type: 'website',
      url: absoluteUrl(`/${locale}`),
      siteName: 'ALINEA',
      title: copy.title,
      description: copy.description,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: [localeMeta[otherLocale].ogLocale],
      images: [
        {
          url: absoluteUrl('/images/og-alinea.jpg'),
          width: 1200,
          height: 630,
          alt: 'ALINEA — We design what comes next.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.title,
      description: copy.description,
      images: [absoluteUrl('/images/og-alinea.jpg')],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      shortcut: '/icon.svg',
    },
    formatDetection: { telephone: false, address: false, email: false },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#090b0d',
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const locale = asLocale((await params).locale)
  const meta = localeMeta[locale]

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${manrope.variable} ${vazirmatn.variable} scroll-smooth bg-background`}
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          {locale === 'fa' ? 'رفتن به محتوای اصلی' : 'Skip to main content'}
        </a>

        <SiteHeader locale={locale} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter locale={locale} />
        <FloatingContact locale={locale} />

        <JsonLd data={[organizationSchema(locale), websiteSchema(locale)]} />
        <GoogleAnalytics />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
