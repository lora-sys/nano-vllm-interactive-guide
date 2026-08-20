---
title: 06 · Prefix Cache：复用已经计算过的前缀
description: 理解完整 block 哈希、链式前缀、引用计数与缓存命中边界。
---

# 06 · Prefix Cache：复用已经计算过的前缀

![06 · Prefix Cache：复用已经计算过的前缀](/illustrations/06-prefix.svg)

## 先看动画：完整前缀如何安全复用

<video controls preload="metadata" playsinline style="width:100%; border:1px solid var(--vp-c-divider); border-radius:12px; background:#0b1020;">
  <source src="/animations/prefix-cache-hash-chain.mp4" type="video/mp4" />
  <track kind="subtitles" src="/animations/prefix-cache-hash-chain.zh-CN.srt" srclang="zh-CN" label="中文" default />
  您的浏览器不支持 HTML5 视频播放。
</video>

> 观看时只抓住三个判断：只复用完整 block；链式 hash 代表完整前缀上下文；命中 block 通过 `ref_count` 被安全共享。下文的代码锚点是概念化阅读路径，并不等同于逐行源码。

## 哪些场景会共享前缀

- 大量请求使用相同 system prompt。
- 同一份长文档被不同问题重复引用。
- 多轮对话的历史部分相同。
- Few-shot 示例固定，只变化最后的用户输入。

如果每次都重新做相同前缀的 Prefill，会浪费 GPU 计算和带宽。Prefix Cache 让后来的 Sequence 直接复用已有完整 KV block。

## 为什么按“完整 block”缓存

一个 block 只有在 token 已填满并稳定后，才适合形成可复用缓存条目。部分 block 仍可能继续追加 token，直接共享会产生写冲突和语义复杂度。

## 链式 hash

BlockManager 不是只对当前 block 的 token 做 hash，而是把前一个 block 的 hash 作为 prefix 输入：

```text
h0 = hash(block0)
h1 = hash(h0, block1)
h2 = hash(h1, block2)
```

这样同样的局部 token block 出现在不同前缀后面，不会被错误认为是同一个完整上下文。

## 命中流程

`can_allocate(seq)` 从第一个完整 block 开始计算 hash：

- hash 存在，且 block token 内容一致：命中，继续下一个 block。
- hash 不存在或内容不同：停止命中。
- 计算新请求还需要多少 block，若空闲不足返回失败。

分配时，命中 block 的 `ref_count` 增加；新 block 才从 free 队列获取。

## 缓存不是越多越好

Prefix Cache 会占用 block，旧条目何时淘汰、hash 冲突如何处理、缓存命中是否值得维护，都属于生产系统需要进一步设计的策略。nano-vLLM 的实现适合作为最小正确模型，而不是完整缓存产品。

<HtmlLab src="/labs/prefix-cache.html" title="06 · Prefix Cache：复用已经计算过的前缀" :height="580" />

<ExerciseCard
  id="06-prefix-cache"
  question="为什么 Prefix Cache 的 hash 要包含前一个 block 的 hash？"
  :choices='["为了让数字更大", "为了表示完整前缀上下文，避免相同局部 block 在不同历史下被误复用", "为了加速 tokenizer", "为了替代引用计数"]'
  :correct="1"
  explanation="Attention 的 K/V 依赖前面所有 token。只有局部 token 相同不够，还必须保证此前上下文也相同。"
  task="准备两个共享 8 个 token、block_size=4 的 prompt，再让第 9 个 token 不同。写出可复用 block 数，并解释为什么部分 block 不复用。"
/>


下一节：[Prefill 与 Decode](/guide/07-prefill-decode)
