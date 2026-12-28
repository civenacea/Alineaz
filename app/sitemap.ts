import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { SITE_URL } from '@/lib/site'
import { services } from '@/lib/data/services'
import { projects } from '@/lib/data/projects'
import { articles } from '@/lib/data/articles'

const staticPaths: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/projects', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/approach', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/innovation', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/journal', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/team', priority: 0.6, changeFrequency: 'monthly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  const add = (
    path: string,
    options: { priority: number; changeFrequency: 'weekly' | 'monthly'; lastModified: Date },
  ) => {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: options.lastModified,
        changeFrequency: options.changeFrequency,
        priority: options.priority,
        alternates: {
          languages: {
            en: `${SITE_URL}/en${path}`,
            fa: `${SITE_URL}/fa${path}`,
          },
        },
      })
    }
  }

  const buildDate = new Date()

  for (const item of staticPaths) {
    add(item.path, { priority: item.priority, changeFrequency: item.changeFrequency, lastModified: buildDate })
  }

  for (const service of services) {
    add(`/services/${service.slug}`, { priority: 0.8, changeFrequency: 'monthly', lastModified: buildDate })
  }

  for (const project of projects) {
    add(`/projects/${project.slug}`, { priority: 0.7, changeFrequency: 'monthly', lastModified: buildDate })
  }

  for (const article of articles) {
    add(`/journal/${article.slug}`, {
      priority: 0.6,
      changeFrequency: 'monthly',
      lastModified: new Date(article.date),
    })
  }

  return entries
}
