import type { Metadata } from 'next'
import Link from 'next/link'
import { Archivo, Manrope, Vazirmatn } from 'next/font/google'
import { ArrowLeft } from 'lucide-react'
import './globals.css'
import { Logo } from '@/components/brand/logo'
import { TechnicalOverlay } from '@/components/ui/technical-overlay'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazirmatn', display: 'swap' })

export const metadata: Metadata = {
  title: '404 — Page not found | ALINEA',
  description: 'The page you are looking for could not be found on ALINEA.',
  robots: { index: false, follow: true },
}

/**
 * Global 404 — used when a URL matches no route at all, including the locale root.
 * Bilingual by design because this page renders outside the /en and /fa layouts.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${manrope.variable} ${vazirmatn.variable} bg-background`}
    >
      <body className="min-h-screen bg-obsidian font-sans text-ivory antialiased">
        <section className="relative isolate flex min-h-screen items-center overflow-hidden bg-obsidian text-ivory">
          <div aria-hidden="true" className="absolute inset-0 bp-grid opacity-50" />
          <TechnicalOverlay className="text-ivory/20" />

          <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12">
            <Logo tone="light" />

            <p
              aria-hidden="true"
              className="mt-12 font-display text-[6rem] font-semibold leading-none tracking-[-0.05em] text-ivory/12 sm:text-[11rem]"
            >
              404
            </p>

            <div className="-mt-6 grid gap-10 border-t border-ivory/10 pt-10 lg:grid-cols-2 lg:gap-16">
              <div lang="en" dir="ltr">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">Error 404</p>
                <h1 className="mt-5 max-w-xl font-display text-3xl font-semibold uppercase leading-[1.02] tracking-[-0.02em] sm:text-5xl">
                  This page is not on the drawing.
                </h1>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/60 sm:text-base">
                  The address you followed may have changed or no longer exists. Return to the
                  homepage to continue exploring ALINEA.
                </p>
                <Link
                  href="/en"
                  className="mt-8 inline-flex min-h-11 items-center gap-3 bg-gold px-7 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to homepage
                </Link>
              </div>

              <div lang="fa" dir="rtl">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">خطای ۴۰۴</p>
                <h1 className="mt-5 max-w-xl font-display text-3xl font-bold leading-[1.3] sm:text-[2.4rem]">
                  این صفحه در نقشه‌ها پیدا نشد.
                </h1>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/60 sm:text-base">
                  نشانی‌ای که دنبال آن بودید تغییر کرده یا دیگر وجود ندارد. می‌توانید از صفحهٔ اصلی
                  دوباره شروع کنید.
                </p>
                <Link
                  href="/fa"
                  className="mt-8 inline-flex min-h-11 items-center gap-3 bg-gold px-7 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  بازگشت به صفحهٔ اصلی
                </Link>
              </div>
            </div>
          </div>
        </section>
      </body>
    </html>
  )
}
