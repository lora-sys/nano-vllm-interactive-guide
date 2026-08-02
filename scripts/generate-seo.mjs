#!/usr/bin/env node

/**
 * Sitemap & Robots.txt Generator
 *
 * 生成 SEO 所需的 sitemap.xml 和 robots.txt
 *
 * 用法：
 *   node scripts/generate-seo.mjs
 */

import { writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const BASE_URL = 'https://lora-sys.github.io/nano-vllm-interactive-guide'

const pages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/guide/00-start', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/01-first-inference', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/02-architecture', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/03-sequence', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/04-scheduler', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/05-kv-cache', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/06-prefix-cache', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/07-prefill-decode', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/08-attention', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/09-sampling', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/10-tensor-parallel', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/11-cuda-graph', priority: '0.9', changefreq: 'weekly' },
  { path: '/guide/12-capstone', priority: '0.9', changefreq: 'weekly' },
  { path: '/reference/source-map', priority: '0.7', changefreq: 'monthly' },
  { path: '/reference/glossary', priority: '0.7', changefreq: 'monthly' },
  { path: '/reference/sources', priority: '0.6', changefreq: 'monthly' },
]

const today = new Date().toISOString().split('T')[0]

function generateSitemap() {
  const urls = pages
    .map(page => `  <url>
    <loc>${BASE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml

# Allow search engines to crawl all content
Disallow:

# Crawl-delay for polite crawling
Crawl-delay: 1`
}

async function main() {
  console.log('🔍 Generating SEO files...\n')

  const sitemap = generateSitemap()
  const robots = generateRobotsTxt()

  const docsDir = resolve('docs')
  const publicDir = join(docsDir, 'public')

  await writeFile(join(publicDir, 'sitemap.xml'), sitemap)
  console.log('✅ Generated: docs/public/sitemap.xml')

  await writeFile(join(publicDir, 'robots.txt'), robots)
  console.log('✅ Generated: docs/public/robots.txt')

  console.log('\n📊 Summary:')
  console.log(`   Pages: ${pages.length}`)
  console.log(`   Sitemap size: ${(sitemap.length / 1024).toFixed(2)} KB`)
  console.log(`   Last updated: ${today}`)
}

main().catch(error => {
  console.error('❌ Error:', error.message)
  process.exit(1)
})
