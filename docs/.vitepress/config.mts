import { defineConfig } from 'vitepress'
import { copyFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

const fullRepo = process.env.GITHUB_REPOSITORY ?? ''
const [owner = '', repo = ''] = fullRepo.split('/')
const onGitHubActions = process.env.GITHUB_ACTIONS === 'true'
const isUserSite = repo === `${owner}.github.io`
const base = onGitHubActions && repo && !isUserSite ? `/${repo}/` : '/'

// VitePress build hook: copy static assets to dist
if (onGitHubActions) {
  const outDir = resolve('docs/.vitepress/dist')
  const publicDir = resolve('docs/public')

  // Ensure outDir exists
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true })
  }

  // Copy files from docs/public to dist
  const filesToCopy = ['llm.txt', 'llm.full.txt', 'sitemap.xml', 'robots.txt']
  for (const file of filesToCopy) {
    const src = join(publicDir, file)
    const dest = join(outDir, file)
    if (existsSync(src)) {
      copyFileSync(src, dest)
      console.log(`📋 Copied ${file} to dist`)
    }
  }

  // Copy entire public directory recursively (for other assets)
  function copyRecursive(src, dest) {
    if (!existsSync(dest)) mkdirSync(dest, { recursive: true })
    for (const entry of readdirSync(src)) {
      const srcPath = join(src, entry)
      const destPath = join(dest, entry)
      const stat = statSync(srcPath)
      if (stat.isDirectory()) {
        copyRecursive(srcPath, destPath)
      } else {
        copyFileSync(srcPath, destPath)
      }
    }
  }

  copyRecursive(publicDir, outDir)
  console.log('✅ All public files copied to dist')
}

export default defineConfig({
  lang: 'zh-CN',
  title: '从零读懂 nano-vLLM',
  description: 'Interactive, source-anchored learning guide to nano-vLLM and vLLM inference internals.',
  base,
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { name: 'keywords', content: 'nano-vllm,vLLM,LLM inference,KV Cache,PagedAttention,CUDA Graph,大模型推理,教程,源码解析,深度学习,AI' }],
    ['meta', { name: 'author', content: 'lora-sys' }],
    ['meta', { name: 'robots', content: 'index, follow' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:title', content: 'nano-vLLM Interactive Guide | Learn vLLM internals interactively' }],
    ['meta', { name: 'og:description', content: 'Chinese-first, browser-based labs and source anchors for PagedAttention, batching, KV Cache, CUDA Graphs, and vLLM inference internals.' }],
    ['meta', { name: 'og:image', content: 'https://lora-sys.github.io/nano-vllm-interactive-guide/social/nano-vllm-interactive-guide-preview.png' }],
    ['meta', { name: 'og:image:width', content: '1280' }],
    ['meta', { name: 'og:image:height', content: '640' }],
    ['meta', { name: 'og:image:alt', content: 'Learn vLLM internals interactively: Scheduler, PagedAttention, and KV Cache' }],
    ['meta', { name: 'og:url', content: 'https://lora-sys.github.io/nano-vllm-interactive-guide/' }],
    ['meta', { name: 'og:site_name', content: 'nano-vLLM Interactive Guide' }],
    ['meta', { name: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'og:locale:alternate', content: 'en_US' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'nano-vLLM Interactive Guide' }],
    ['meta', { name: 'twitter:description', content: 'Interactive, no-GPU learning labs and source anchors for vLLM inference internals.' }],
    ['meta', { name: 'twitter:image', content: 'https://lora-sys.github.io/nano-vllm-interactive-guide/social/nano-vllm-interactive-guide-preview.png' }],
    ['meta', { name: 'twitter:image:alt', content: 'Learn vLLM internals interactively: Scheduler, PagedAttention, and KV Cache' }],
    ['link', { rel: 'icon', href: `${base}favicon.svg` }],
    ['link', { rel: 'canonical', href: 'https://lora-sys.github.io/nano-vllm-interactive-guide/' }],
    ['script', { type: 'application/ld+json', innerHTML: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "nano-vLLM Interactive Guide",
      "alternateName": "从零读懂 nano-vLLM",
      "description": "Chinese-first interactive learning guide to nano-vLLM and vLLM inference internals, with browser labs and source anchors.",
      "url": "https://lora-sys.github.io/nano-vllm-interactive-guide/",
      "image": "https://lora-sys.github.io/nano-vllm-interactive-guide/social/nano-vllm-interactive-guide-preview.png",
      "inLanguage": ["zh-CN", "en"],
      "educationalLevel": "intermediate",
      "learningResourceType": "tutorial",
      "about": [
        {
          "@type": "Thing",
          "name": "nano-vLLM"
        },
        {
          "@type": "Thing",
          "name": "大模型推理引擎"
        },
        {
          "@type": "Thing",
          "name": "PagedAttention"
        }
      ]
    })}]
  ],
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' }
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'nano-vLLM 交互式教程',
    search: { provider: 'local' },
    nav: [
      { text: '开始学习', link: '/guide/00-start' },
      { text: 'English', link: '/en/' },
      { text: '源码地图', link: '/reference/source-map' },
      { text: '术语表', link: '/reference/glossary' },
      { text: '上游项目', link: 'https://github.com/GeeeekExplorer/nano-vllm' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '第一部分 · 建立全局认识',
          collapsed: false,
          items: [
            { text: '00 · 学习路线与环境', link: '/guide/00-start' },
            { text: '01 · 第一次推理', link: '/guide/01-first-inference' },
            { text: '02 · 读懂整体架构', link: '/guide/02-architecture' },
            { text: '03 · Sequence 状态机', link: '/guide/03-sequence' }
          ]
        },
        {
          text: '第二部分 · 调度与内存',
          collapsed: false,
          items: [
            { text: '04 · Scheduler 与连续批处理', link: '/guide/04-scheduler' },
            { text: '05 · 分页 KV Cache', link: '/guide/05-kv-cache' },
            { text: '06 · Prefix Cache', link: '/guide/06-prefix-cache' },
            { text: '07 · Prefill 与 Decode', link: '/guide/07-prefill-decode' }
          ]
        },
        {
          text: '第三部分 · GPU 执行与扩展',
          collapsed: false,
          items: [
            { text: '08 · Attention 与缓存写入', link: '/guide/08-attention' },
            { text: '09 · Sampling 采样', link: '/guide/09-sampling' },
            { text: '10 · Tensor Parallel', link: '/guide/10-tensor-parallel' },
            { text: '11 · CUDA Graph', link: '/guide/11-cuda-graph' },
            { text: '12 · 综合项目与 Benchmark', link: '/guide/12-capstone' }
          ]
        }
      ],
      '/reference/': [
        { text: '参考资料', items: [
          { text: '源码地图', link: '/reference/source-map' },
          { text: '术语表', link: '/reference/glossary' },
          { text: '资料来源与版本说明', link: '/reference/sources' },
          { text: '上游兼容性', link: '/reference/upstream-compatibility' }
        ] }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/lora-sys/nano-vllm-interactive-guide' }
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一节', next: '下一节' },
    lastUpdated: { text: '最后更新' },
    footer: {
      message: '社区教程，与 nano-vLLM 上游项目无官方隶属关系。',
      copyright: '基于 MIT License 开放'
    }
  }
})
