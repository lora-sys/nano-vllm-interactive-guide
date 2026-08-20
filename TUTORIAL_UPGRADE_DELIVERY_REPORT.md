# nano-vLLM 互动教程升级交付报告

**交付日期：** 2026-08-19
**范围：** `lora-sys/nano-vllm-interactive-guide` 的 Scheduler、Sequence、Paged KV Cache 与 Prefill/Decode 核心学习链路。

## 交付概述

本轮升级将教程中最易混淆的推理机制转换为可观察、可预测、可解释的学习对象。两支新增 Manim 原理动画均采用统一深色视觉系统、中文旁白、独立中文字幕和 1080p60 输出；对应章节不再把互动实验当作孤立控件面板，而是引导学习者完成“预测 → 运行 → 解释”的闭环。

| 模块 | 新增或升级的学习资产 | 学习者获得的关键直觉 |
|---|---|---|
| 05 · Paged KV Cache | `kv-cache-paged.mp4`、中文 SRT、动画嵌入、任务式实验 | `block_table` 保持逻辑顺序；物理 block 可以离散；追加时先检查、再分配。 |
| 07 · Prefill / Decode | `prefill-decode-rhythm.mp4`、中文 SRT、动画嵌入、任务式实验 | `is_prefill` 选择不同输入形状与缓存关系；Prefill 是批量建 KV，Decode 是每条一 token、读取长历史。 |
| 03 · Sequence | 已在此前阶段升级 | 区分状态、计划、执行和缓存提交的不同时间点。 |
| 04 · Scheduler | 已在此前阶段升级 | 通过 token 预算、队列与 Chunked Prefill 解释连续批处理决策。 |

## 新增动画资产

| 文件 | 规格 | 内容 |
|---|---|---|
| `docs/public/animations/kv-cache-paged.mp4` | 1920×1080、60fps、约 134 秒、中文旁白 | 连续预留与分页、逻辑页表、离散物理 block、追加边界、引用计数与代码回链。 |
| `docs/public/animations/kv-cache-paged.zh-CN.srt` | 中文 WebVTT-compatible SRT 轨 | 浏览器播放器可切换中文字幕。 |
| `docs/public/animations/prefill-decode-rhythm.mp4` | 1920×1080、60fps、约 139 秒、中文旁白 | 同一请求的两种节奏、批量 Prefill、单 token Decode、输入形状、TTFT/TPOT 与代码回链。 |
| `docs/public/animations/prefill-decode-rhythm.zh-CN.srt` | 中文 WebVTT-compatible SRT 轨 | 浏览器播放器可切换中文字幕。 |

KV Cache 与 Prefill/Decode 动画均经历了低画质逐场渲染、代表帧视觉审查、布局修订、音画同步核对和高画质定稿。KV Cache 动画解决了页表箭头交叉、追加文字重叠与 `ref_count` 状态歧义；Prefill/Decode 动画解决了模型框文字裁切、批处理标签越界与 Decode 历史增长格遮挡长度标签。

## 互动实验闭环

### Paged KV Cache

默认任务为 `block_size=4`、A=11 token、B 从完整页追加一个 token。学习者先预测 A 所需 block 数、最后一页空位和 B 跨页是否需要新 block；随后在界面中观察 A 获得离散 `block_table=[7,2,14]`、B 经过 `can_append()` 与 `may_append()` 后从 `[0]` 变为 `[0,9]`，再通过释放操作看到物理资源回到 `free_block_ids`。将 block size 改为 8 后，实验要求重新预测，能够对比内部碎片和页数的变化。

### Prefill / Decode

默认任务为 A=8、B=12 prompt token。学习者先预测首轮 Prefill 总工作量为 20 token，以及两条请求进入 Decode 后的概念输入形状 `[2,1]`；运行后，界面先展示 `is_prefill=True`、`input_ids=[1,20]` 与 prompt KV 建立，再展示 `is_prefill=False`、`input_ids=[2,1]`、`context_lens` 增长和持续读取历史 KV。将 B 的 prompt 长度调为 20 后，学习者能验证 Prefill 总量改变为 28，而两条活跃 Sequence 的 Decode 形状仍为 `[2,1]`。

## 文档与代码锚点

章节 05 与 07 均在动画后立即给出单一核心判断、任务表、嵌入式实验和课后习题。章节中明确说明代码锚点是**概念化阅读路径，不等同于上游源码逐行转录**。第 05 章聚焦 `block_table`、`can_append()` 与 `may_append()`；第 07 章聚焦 `is_prefill`、`prepare_prefill`、`prepare_decode`、`context_lens` 与 `block_tables`。

## 验收记录

| 检查项 | 结果 |
|---|---|
| KV Cache 实验 HTML 语法检查 | 通过 |
| Prefill/Decode 实验 HTML 语法检查 | 通过 |
| KV Cache 默认预测、分配、跨页追加、释放与 block-size 对比 | 浏览器验证通过 |
| Prefill/Decode 默认预测、Prefill、Decode 与机制核对 | 浏览器验证通过 |
| VitePress 章节页面与独立实验页加载 | 浏览器验证通过 |
| 全站 `npm run check` | 通过；包含课程结构、独立 HTML、LLM 文本生成与 VitePress 生产构建。 |

更细的场景及浏览器回归证据已记录在 [`INTEGRATION_NOTES.md`](./INTEGRATION_NOTES.md)。

## 后续维护位置

| 目标 | 主要文件 |
|---|---|
| 更新 KV Cache 动画 | `../kv_cache_animation/video.py` 与同目录 `scenes.md` |
| 更新 Prefill/Decode 动画 | `../prefill_decode_animation/video.py` 与同目录 `scenes.md` |
| 更新 KV Cache 课堂内容 | `docs/guide/05-kv-cache.md`、`docs/public/labs/kv-cache.html` |
| 更新 Prefill/Decode 课堂内容 | `docs/guide/07-prefill-decode.md`、`docs/public/labs/prefill-decode.html` |
| 查看持续集成证据 | `INTEGRATION_NOTES.md` |
