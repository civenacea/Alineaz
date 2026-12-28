import type { Metadata } from 'next'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageHero } from '@/components/ui/page-hero'
import { Reveal } from '@/components/motion/reveal'
import { WhatsAppIcon } from '@/components/icons/whatsapp-icon'
import { ContactForm } from '@/components/contact/contact-form'
import { JsonLd } from '@/components/seo/json-ld'
import { contactPageContent } from '@/lib/content/pages'
import { ui } from '@/lib/content/ui'
import { contact } from '@/lib/site'
import { SITE_URL } from '@/lib/site'
import { breadcrumbSchema, buildMetadata } from '@/lib/seo'
import { asLocale, localeMeta, localePath, pick, type Locale } from '@/lib/i18n'
import { containerClass } from '@/lib/utils'

const seo: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Contact — Start a Landmark Project with ALINEA',
    description:
      'Discuss your architecture, engineering or construction project with ALINEA. Call, message on WhatsApp, email or send a project inquiry through our business development form.',
  },
  fa: {
    title: 'تماس — آغاز یک پروژهٔ شاخص با آلینیا',
    description:
      'دربارهٔ پروژهٔ معماری، مهندسی یا ساختمانی خود با آلینیا گفت‌وگو کنید. تماس تلفنی، واتساپ، ایمیل یا ارسال درخواست پروژه از طریق فرم توسعهٔ کسب‌وکار.',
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
    path: '/contact',
    title: seo[locale].title,
    description: seo[locale].description,
    image: '/images/hero-alinea-next.webp',
  })
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = asLocale((await params).locale)
  const t = (value: { en: string; fa: string }) => pick(value, locale)
  const isFa = locale === 'fa'

  const crumbs = [
    { name: t(ui.nav.home), path: `/${locale}` },
    { name: t(ui.nav.contact), path: `/${locale}/contact` },
  ]

  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: seo[locale].title,
    description: seo[locale].description,
    url: `${SITE_URL}/${locale}/contact`,
    inLanguage: localeMeta[locale].htmlLang,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'ALINEA' },
  }

  const nextSteps = pick(contactPageContent.nextSteps, locale)

  return (
    <>
      <JsonLd data={[contactPageSchema, breadcrumbSchema(crumbs)]} />

      <PageHero
        locale={locale}
        eyebrow={t(contactPageContent.hero.eyebrow)}
        title={t(contactPageContent.hero.title)}
        lead={t(contactPageContent.hero.lead)}
        image="/images/hero-alinea-next.webp"
        imageAlt={t(ui.hero.imageAlt)}
        breadcrumbs={[
          { label: t(ui.nav.home), href: localePath(locale) },
          { label: t(ui.nav.contact) },
        ]}
        breadcrumbLabel={isFa ? 'مسیر صفحه' : 'Breadcrumb'}
      >
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/60 sm:text-base">
          {t(contactPageContent.hero.body)}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`tel:${contact.phone.tel}`}
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-gold px-7 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
          >
            <Phone className="size-4" aria-hidden="true" />
            {t(ui.actions.callNow)}
            <span dir="ltr" className="font-mono text-[11px] font-medium tracking-[0.06em] text-obsidian/70">
              {t(contact.phone.display)}
            </span>
          </a>
          <a
            href={contact.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-ivory/30 px-7 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-obsidian"
          >
            <WhatsAppIcon className="size-4" />
            {t(ui.actions.whatsapp)}
          </a>
        </div>
      </PageHero>

      <section className="bg-charcoal py-20 sm:py-24 lg:py-28">
        <div className={containerClass()}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Contact details */}
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="font-display text-2xl font-semibold uppercase leading-[1.12] tracking-[-0.015em] text-ivory sm:text-[1.9rem]">
                  {t(contactPageContent.detailsTitle)}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone/80 sm:text-[0.95rem]">
                  {t(contactPageContent.detailsText)}
                </p>
              </Reveal>

              <ul className="mt-9 border-t border-ivory/10">
                <li className="border-b border-ivory/10 py-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                    <Phone className="size-3.5 text-gold" aria-hidden="true" />
                    {t(ui.footer.phone)}
                  </p>
                  <a
                    href={`tel:${contact.phone.tel}`}
                    dir="ltr"
                    className="mt-2 block w-fit font-display text-xl font-semibold leading-tight tracking-[-0.01em] text-ivory underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-ivory sm:text-[1.55rem]"
                  >
                    {t(contact.phone.display)}
                  </a>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`tel:${contact.phone.tel}`}
                      className="inline-flex items-center gap-2 bg-obsidian px-4 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      <Phone className="size-3.5" aria-hidden="true" />
                      {t(ui.actions.callNow)}
                    </a>
                    <a
                      href={contact.whatsapp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-ivory/25 px-4 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ivory hover:bg-obsidian hover:text-ivory"
                    >
                      <WhatsAppIcon className="size-3.5" />
                      {t(ui.actions.whatsapp)}
                    </a>
                  </div>
                </li>
                <li className="border-b border-ivory/10 py-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                    <MessageCircle className="size-3.5 text-gold" aria-hidden="true" />
                    {t(ui.footer.whatsapp)}
                  </p>
                  <a
                    href={contact.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-2 inline-block text-base text-ivory underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-ivory"
                  >
                    {t(contact.whatsapp.display)}
                  </a>
                </li>
                <li className="border-b border-ivory/10 py-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                    <Mail className="size-3.5 text-gold" aria-hidden="true" />
                    {t(ui.footer.email)}
                  </p>
                  <a
                    href={`mailto:${contact.email.address}`}
                    dir="ltr"
                    className="mt-2 inline-block break-words text-base text-ivory underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-ivory"
                  >
                    {t(contact.email.display)}
                  </a>
                </li>
                <li className="border-b border-ivory/10 py-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                    <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                    {t(ui.footer.headOffice)}
                  </p>
                  <p className="mt-2 text-base text-ivory">{t(contact.address.display)}</p>
                </li>
                <li className="border-b border-ivory/10 py-5">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-stone/75">
                    <Clock className="size-3.5 text-gold" aria-hidden="true" />
                    {t(ui.footer.hours)}
                  </p>
                  <p className="mt-2 text-base text-ivory">{pick(contact.hours, locale)}</p>
                </li>
              </ul>

              <Reveal delay={0.08}>
                <div className="mt-10">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-stone/75">
                    {t(contactPageContent.nextStepsTitle)}
                  </h3>
                  <ol className="mt-5 space-y-5">
                    {nextSteps.map((step, index) => (
                      <li key={index} className="flex gap-4 text-sm leading-relaxed text-stone/80">
                        <span className="mt-px font-mono text-[10px] tracking-[0.16em] text-stone/60">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>

            {/* Inquiry form */}
            <div className="lg:col-span-7 lg:col-start-6">
              <Reveal delay={0.06}>
                <div className="border border-ivory/10 bg-charcoal p-6 sm:p-8 lg:p-10">
                  <h2 className="font-display text-2xl font-semibold uppercase leading-[1.12] tracking-[-0.015em] text-ivory sm:text-[1.9rem]">
                    {t(ui.form.title)}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone/80">
                    {t(ui.form.intro)}
                  </p>
                  <div className="mt-9">
                    <ContactForm locale={locale} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
