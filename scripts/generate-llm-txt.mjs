#!/usr/bin/env node

/**
 * LLM.txt / LLM.full.txt Generator
 *
 * 生成 LLM-friendly 文本文件，用于 AI 训练和爬取。
 * 参考：https://llmstxt.org/
 *
 * 生成文件：
 *   - llm.txt     简洁版（~500-1000 tokens）
 *   - llm.full.txt 完整版（所有文档内容）
 *
 * 用法：
 *   node scripts/generate-llm-txt.mjs
 */

import { readFile, writeFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const DOCS_DIR = resolve('docs')
const OUTPUT_DIR = resolve('docs/public')

// ==================== Markdown 处理 ====================

/**
 * 简单的 Markdown 转纯文本（保留结构但移除 HTML）
 */
function markdownToText(md) {
  let text = md
    // 移除 frontmatter
    .replace(/^---[\s\S]*?---\n/, '')
    // 移除 HTML 注释
    .replace(/<!--[\s\S]*?-->/g, '')
    // 移除内联 HTML 标签
    .replace(/<[^>]+>/g, '')
    // 移除 markdown 链接语法 [text](url) -> text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    // 移除图片语法 ![alt](url) -> alt
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    // 保留粗体/斜体（移除标记）
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    // 处理标题
    .replace(/^#{1,6}\s+(.+)$/gm, (match, title) => {
      const level = match.match(/^#+/)[0].length
      return level <= 2 ? `\n${title}\n${'─'.repeat(Math.min(title.length, 60))}\n` : `\n${title}\n`
    })

  // 处理列表
  text = text.replace(/^[\*\-\+]\s+/gm, '• ')
  text = text.replace(/^\d+\.\s+/gm, '  ')

  // 处理引用块
  text = text.replace(/^>\s+(.+)$/gm, '  ❝ $1')

  // 处理分隔线
  text = text.replace(/^[\-\*_]{3,}$/gm, '\n' + '─'.repeat(60) + '\n')

  // 移除多余空行
  text = text.replace(/\n{3,}/g, '\n\n')

  // 移除行尾空格
  text = text.split('\n').map(line => line.trimEnd()).join('\n')

  return text.trim()
}

/**
 * 提取文档摘要（前 200 字）
 */
function extractExcerpt(md, maxLength = 200) {
  const text = markdownToText(md)
  // 移除 frontmatter 后的内容
  const cleanText = text.replace(/^---[\s\S]*?---\s*/, '')
  // 提取第一个有效段落
  const firstParagraph = cleanText
    .split('\n\n')
    .find(p => p.trim().length > 50 && !p.startsWith('─'))
  if (!firstParagraph) return ''
  return firstParagraph
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .substring(0, maxLength)
}

// ==================== 文件读取 ====================

async function readMarkdownFiles() {
  const guideDir = join(DOCS_DIR, 'guide')
  const referenceDir = join(DOCS_DIR, 'reference')
  const indexPath = join(DOCS_DIR, 'index.md')

  const files = {}

  // 读取首页
  files['index'] = await readFile(indexPath, 'utf8')

  // 读取所有章节
  const guideFiles = await readdir(guideDir)
  for (const file of guideFiles.sort()) {
    if (file.endsWith('.md')) {
      const key = file.replace('.md', '')
      files[key] = await readFile(join(guideDir, file), 'utf8')
    }
  }

  // 读取参考资料
  const refFiles = await readdir(referenceDir)
  for (const file of refFiles.sort()) {
    if (file.endsWith('.md')) {
      const key = `ref-${file.replace('.md', '')}`
      files[key] = await readFile(join(referenceDir, file), 'utf8')
    }
  }

  return files
}

// ==================== LLM.txt 生成 ====================

function generateLLMtxt(files) {
  const index = files['index']
  const indexExcerpt = extractExcerpt(index, 150)

  const chapters = Object.keys(files)
    .filter(k => k.startsWith('0') || k.startsWith('1') || k.startsWith('2'))
    .map(key => {
      const content = files[key]
      const titleMatch = content.match(/^title:\s*(.+)$/m)
      const title = titleMatch ? titleMatch[1] : key
      const descMatch = content.match(/^description:\s*(.+)$/m)
      const desc = descMatch ? descMatch[1] : ''
      const excerpt = extractExcerpt(content, 100)
      return `- [${title}](guide/${key}.md): ${desc}\n  ${excerpt}`
    })
    .join('\n\n')

  const glossary = files['ref-glossary']
    ? markdownToText(files['ref-glossary']).split('\n').slice(0, 20).join('\n')
    : ''

  return `# 从零读懂 nano-vLLM

${indexExcerpt}

## 教程章节

${chapters}

## 核心术语

${glossary}

## 快速开始

- 🚀 在线学习: https://lora-sys.github.io/nano-vllm-interactive-guide/
- 📖 源码: https://github.com/GeeeekExplorer/nano-vllm
- 📚 本教程: https://github.com/lora-sys/nano-vllm-interactive-guide

## 学习路径

1. **概念轨**（无 GPU）: 完成 13 个 HTML 互动实验 + 每章习题
2. **源码轨**（Python）: 按章节阅读源码，追踪请求生命周期
3. **运行轨**（CUDA）: 执行 example.py，调试与 benchmark

## 核心技术

- KV Cache & PagedAttention
- Prefix Cache 前缀缓存
- Continuous Batching 连续批处理
- Prefill & Decode 分离
- Tensor Parallel 张量并行
- CUDA Graph 捕获

---
生成时间: ${new Date().toISOString().split('T')[0]}
完整版: llm.full.txt
`
}

// ==================== LLM.full.txt 生成 ====================

function generateLLMfulltxt(files) {
  const parts = []

  // 封面
  parts.push('# 从零读懂 nano-vLLM：交互式源码教程\n')
  parts.push('**面向开发者与初学者的开源教程**\n')
  parts.push('通过 13 个纯 HTML 互动实验 + 13 章中文教程 + 每章课后习题，从一次 generate() 请求出发，逐步理解 nano-vLLM 的完整推理引擎。\n')
  parts.push('─'.repeat(60) + '\n')

  // 首页
  parts.push('## 项目简介\n')
  const indexText = markdownToText(files['index'])
  parts.push(indexText.replace(/^─.+$/, '').trim())
  parts.push('\n\n' + '─'.repeat(60) + '\n')

  // 教程章节
  parts.push('\n## 教程正文\n')

  const chapters = Object.keys(files)
    .filter(k => k.startsWith('0') || k.startsWith('1') || k.startsWith('2'))
    .sort()

  for (const key of chapters) {
    const content = files[key]
    const titleMatch = content.match(/^title:\s*(.+)$/m)
    const title = titleMatch ? titleMatch[1] : key
    const descMatch = content.match(/^description:\s*(.+)$/m)
    const desc = descMatch ? descMatch[1] : ''

    parts.push(`\n\n${'─'.repeat(60)}\n\n# ${title}\n\n`)
    parts.push(`**${desc}**\n\n`)
    parts.push(markdownToText(content))
  }

  // 参考资料
  parts.push('\n\n' + '─'.repeat(60) + '\n\n## 参考资料\n\n')

  // 源码地图
  if (files['ref-source-map']) {
    parts.push('### 源码地图\n\n')
    parts.push(markdownToText(files['ref-source-map']))
    parts.push('\n\n')
  }

  // 术语表
  if (files['ref-glossary']) {
    parts.push('### 术语表\n\n')
    parts.push(markdownToText(files['ref-glossary']))
    parts.push('\n\n')
  }

  // 资料来源
  if (files['ref-sources']) {
    parts.push('### 资料来源\n\n')
    parts.push(markdownToText(files['ref-sources']))
    parts.push('\n\n')
  }

  // 尾部信息
  parts.push('\n' + '─'.repeat(60) + '\n\n')
  parts.push('## 贡献与许可\n\n')
  parts.push('欢迎提交 Issue 和 Pull Request！\n\n')
  parts.push('- 📖 修正源码解释\n')
  parts.push('- 🐛 报告小白常见误区\n')
  parts.push('- ✨ 改进互动实验\n')
  parts.push('- 📊 增加可复现 benchmark\n\n')
  parts.push('本项目代码与内容采用 MIT License。\n\n')
  parts.push('上游 nano-vLLM 同样采用 MIT License，版权归原作者所有。\n\n')
  parts.push('─'.repeat(60) + '\n\n')
  parts.push(`生成时间: ${new Date().toISOString().split('T')[0]}\n`)
  parts.push('项目地址: https://github.com/lora-sys/nano-vllm-interactive-guide\n')
  parts.push('在线教程: https://lora-sys.github.io/nano-vllm-interactive-guide/\n')

  return parts.join('')
}

// ==================== 主函数 ====================

async function main() {
  console.log('🔍 Generating LLM.txt files...\n')

  // 读取所有文档
  const files = await readMarkdownFiles()

  // 生成 llm.txt
  const llmtxt = generateLLMtxt(files)
  const llmtxtPath = join(OUTPUT_DIR, 'llm.txt')
  await writeFile(llmtxtPath, llmtxt)
  console.log(`✅ Generated: ${llmtxtPath} (${(llmtxt.length / 1024).toFixed(2)} KB)`)

  // 生成 llm.full.txt
  const llmfulltxt = generateLLMfulltxt(files)
  const llmfulltxtPath = join(OUTPUT_DIR, 'llm.full.txt')
  await writeFile(llmfulltxtPath, llmfulltxt)
  console.log(`✅ Generated: ${llmfulltxtPath} (${(llmfulltxt.length / 1024).toFixed(2)} KB)`)

  // 统计信息
  console.log('\n📊 Summary:')
  console.log(`   Total docs processed: ${Object.keys(files).length}`)
  console.log(`   llm.txt size: ${(llmtxt.length / 1024).toFixed(2)} KB (~${Math.round(llmtxt.length / 4)} chars)`)

  // 估算 tokens（简单规则：4 字符 ≈ 1 token）
  const estimatedTokens = Math.round(llmtxt.length / 4)
  console.log(`   llm.txt estimated tokens: ~${estimatedTokens}`)

  const fullTokens = Math.round(llmfulltxt.length / 4)
  console.log(`   llm.full.txt estimated tokens: ~${fullTokens}`)
}

main().catch(error => {
  console.error('❌ Error:', error.message)
  process.exit(1)
})
