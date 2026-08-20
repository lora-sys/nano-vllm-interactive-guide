# 全站动画与互动升级路线图

## 目标

将 `nano-vllm-interactive-guide` 的 13 个教程页面由“阅读说明 + 独立控件”升级为一致的学习体验：每个核心机制页具备短原理动画或交互式过程演示；每个可操作主题采用“预测 → 运行 → 解释”的任务闭环；每个代码锚点明确标注为概念化阅读路径，而非逐行源码复刻。

## 当前覆盖

| 章节 | 原理动画 | 中文旁白 / 字幕 | 预测闭环实验 | 状态 |
|---|---|---:|---:|---|
| 03 · Sequence | 有 | 有 | 有 | 已完成 |
| 04 · Scheduler | 有 | 有 | 有 | 已完成 |
| 05 · Paged KV Cache | 有 | 有 | 有 | 已完成 |
| 07 · Prefill / Decode | 有 | 有 | 有 | 已完成 |
| 00–02、06、08–12 | 无独立原理动画 | 无 | 多数仅为控件或计算器 | 待升级 |

## 实施波次

### 波次 A：单请求推理主链补齐

| 章节 | 动画核心问题 | 实验闭环 | 验收判断 |
|---|---|---|---|
| 06 · Prefix Cache | “相同局部 token 为什么还需要链式前缀 hash？” | 预测可复用完整 block 数 → 逐块比对 hash 链 → 解释 partial block 不复用、引用计数变化 | 共享 8 token、分叉第 9 token 时仅两个完整 block 复用。 |
| 08 · Attention | “一个新 token 的 K/V 究竟写到哪个物理槽？” | 预测逻辑 token 到 slot 的映射 → 执行 scatter 写入 → 用 block table / slot mapping 解释 | 对给定 block table 与 token position 写入唯一物理 slot。 |
| 11 · CUDA Graph | “为何 Decode 适合 replay，而动态 Prefill 不适合？” | 预测稳定 shape 是否可 replay → warmup/capture/replay → 解释静态缓冲区与 launch 次数 | 更换 batch shape 后必须重新捕获或退回 Eager。 |

### 波次 B：输出与并行计算链

| 章节 | 动画核心问题 | 实验闭环 | 验收判断 |
|---|---|---|---|
| 09 · Sampling | “temperature 如何让 logits 的竞争关系改变？” | 预测最高 token 概率与抽样趋势 → 调温采样 → 用 softmax 分布解释 | 升温后分布更平、重复采样更分散。 |
| 10 · Tensor Parallel | “Column / Row 切分何时需要通信？” | 预测矩阵切分和 all-reduce 位置 → 多 rank 运行 → 解释局部输出如何汇合 | Row Parallel 汇总局部和，Column Parallel 保留分片输出。 |

### 波次 C：学习入口与系统收束

| 章节 | 升级形式 | 闭环主题 |
|---|---|---|
| 00 · 学习路线 | 交互式推理 step 地图与已学概念回顾 | 预测从请求到 token 的下一控制模块。 |
| 01 · 首次推理 | token 旅行短动画 | 预测 Prompt、KV、Sampler 在一次 step 中的先后顺序。 |
| 02 · 整体架构 | Engine / Scheduler / Runner / Model 流程动画 | 预测一条请求跨越哪些组件。 |
| 12 · 综合项目 | 端到端故障诊断时间线 | 用证据选择应先检查的模块并解释结果。 |

## 统一设计与工程约束

所有新增动画采用 ManimCE、深色统一配色、中文旁白、独立 SRT 字幕、1080p60 定稿。每支动画遵循音频先行、逐场时长绑定、低画质渲染、代表帧审查、高画质定稿的流程。实验页面不执行真实模型，而以可复现的概念状态机显示字段、资源和决策变化；涉及代码的内容均添加“概念化代码锚点，不等同于逐行源码”的提醒。

## GitHub 发布策略

所有波次完成后，执行完整 HTML 语法检查、VitePress 生产构建、媒体路径检查与关键实验浏览器回归。随后在 `main` 创建一个含动画媒体、章节、实验、路线图和验证记录的提交，推送至 [`lora-sys/nano-vllm-interactive-guide`](https://github.com/lora-sys/nano-vllm-interactive-guide)。

## 执行检查点（2026-08-19）

Attention 已完成 1080p60 中文旁白动画、独立 SRT、章节嵌入与构建验证；Prefix Cache 已完成六段旁白和逐场时长计划，下一步为 `prefix_cache_animation/video.py` 实现、低画质审查、定稿、章节与实验重构。CUDA Graph、Sampling、Tensor Parallel 及入口/综合章节仍按上述波次待执行；在这些资产完成前不创建最终 GitHub 提交或推送。
