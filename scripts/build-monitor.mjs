#!/usr/bin/env node

/**
 * Build Performance Monitor
 *
 * 记录并报告构建性能指标：
 * - 构建时间
 * - 产物大小
 * - 最大文件
 * - 缓存命中率（如果可用）
 *
 * 用法：
 *   node scripts/build-monitor.mjs
 *   node scripts/build-monitor.mjs --json  # JSON 格式输出
 */

import { readdir, stat } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { performance, PerformanceObserver } from 'node:perf_hooks'

const DIST_DIR = resolve('docs/.vitepress/dist')
const OUTPUT_JSON = process.argv.includes('--json')

async function getDirSize(dir, maxDepth = 3, currentDepth = 0) {
  try {
    const entries = await readdir(dir, { withFileTypes: true })
    let totalSize = 0
    const files = []

    for (const entry of entries) {
      const fullPath = join(dir, entry.name)
      if (entry.isDirectory() && currentDepth < maxDepth) {
        const { size, files: subFiles } = await getDirSize(fullPath, maxDepth, currentDepth + 1)
        totalSize += size
        files.push(...subFiles)
      } else if (entry.isFile()) {
        const stats = await stat(fullPath)
        totalSize += stats.size
        files.push({ path: fullPath, size: stats.size })
      }
    }

    return { size: totalSize, files }
  } catch (error) {
    return { size: 0, files: [] }
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

function formatDuration(ms) {
  if (ms < 1000) return `${ms.toFixed(0)}ms`
  return `${(ms / 1000).toFixed(2)}s`
}

async function main() {
  console.log('🔍 Build Performance Monitor\n')

  // 检查构建产物是否存在
  try {
    await stat(DIST_DIR)
  } catch {
    console.error('❌ Build artifact not found. Run `npm run docs:build` first.')
    process.exit(1)
  }

  // 测量产物大小
  const startTime = performance.now()
  const { size, files } = await getDirSize(DIST_DIR)
  const measureTime = performance.now() - startTime

  // 按大小排序
  const topFiles = files
    .sort((a, b) => b.size - a.size)
    .slice(0, 10)

  // 按扩展名分组
  const byExtension = files.reduce((acc, file) => {
    const ext = file.path.split('.').pop() || 'unknown'
    acc[ext] = (acc[ext] || 0) + 1
    return acc
  }, {})

  // 计算指标
  const totalFiles = files.length
  const avgFileSize = totalFiles > 0 ? size / totalFiles : 0

  const metrics = {
    timestamp: new Date().toISOString(),
    totalSize: size,
    totalSizeFormatted: formatBytes(size),
    totalFiles,
    avgFileSize,
    avgFileSizeFormatted: formatBytes(avgFileSize),
    topFiles: topFiles.map(f => ({
      path: f.path.replace(DIST_DIR + '/', ''),
      size: f.size,
      sizeFormatted: formatBytes(f.size)
    })),
    byExtension: Object.entries(byExtension)
      .sort((a, b) => b[1] - a[1])
      .reduce((acc, [ext, count]) => {
        acc[ext] = count
        return acc
      }, {}),
    measureTimeMs: measureTime,
    measureTimeFormatted: formatDuration(measureTime)
  }

  if (OUTPUT_JSON) {
    console.log(JSON.stringify(metrics, null, 2))
  } else {
    console.log(`📦 Total Size: ${metrics.totalSizeFormatted}`)
    console.log(`📄 Total Files: ${totalFiles}`)
    console.log(`📊 Avg File Size: ${metrics.avgFileSizeFormatted}`)
    console.log(`⏱️  Scan Time: ${metrics.measureTimeFormatted}`)
    console.log('')
    console.log('📁 Files by Extension:')
    Object.entries(metrics.byExtension).forEach(([ext, count]) => {
      console.log(`  .${ext}: ${count}`)
    })
    console.log('')
    console.log('🏆 Top 10 Largest Files:')
    metrics.topFiles.forEach((file, i) => {
      console.log(`  ${i + 1}. ${file.path} (${file.sizeFormatted})`)
    })
    console.log('')

    // 性能警告
    if (size > 50 * 1024 * 1024) {
      console.warn('⚠️  Warning: Build size exceeds 50MB. Consider code splitting.')
    }
    if (topFiles[0]?.size > 5 * 1024 * 1024) {
      console.warn('⚠️  Warning: Largest file exceeds 5MB. Consider splitting.')
    }
  }

  process.exit(0)
}

main().catch(error => {
  console.error('❌ Error:', error.message)
  process.exit(1)
})
