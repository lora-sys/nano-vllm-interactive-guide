# 从零读懂 nano-vLLM

<div align=”center”>

![nano-vLLM 交互式教程封面](docs/public/illustrations/02-architecture.svg#gh-dark-mode-only)
![nano-vLLM 交互式教程封面](docs/public/illustrations/02-architecture.svg#gh-light-mode-only)

**面向开发者与初学者的交互式源码教程**

通过 **13 个纯 HTML 互动实验 + 13 章中文教程 + 每章课后习题**，
从一次 `generate()` 请求出发，逐步理解 nano-vLLM 的完整推理引擎。

[🚀 开始学习](https://lora-sys.github.io/nano-vllm-interactive-guide/guide/00-start) · [📖 查看源码地图](docs/reference/source-map.md) · [🔧 上游项目](https://github.com/GeeeekExplorer/nano-vllm)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![VitePress](https://img.shields.io/badge/VitePress-1.6-blue.svg)](https://vitepress.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22-green.svg)](https://nodejs.org)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Auto%20Deploy-2ea44f.svg)](https://pages.github.com)

[English](#english) | [中文](#中文)

</div>

---

## 🌟 项目亮点

<table>
<tr>
<td width=”25%” align=”center”>

### 🧪 13 个 HTML 互动实验

无需 GPU，直接在浏览器体验调度队列、KV Cache、采样概率等核心机制

</td>
<td width=”25%” align=”center”>

### 📚 13 章源码级教程

从第一次 `generate()` 调用出发，逐步拆解 Scheduler、PagedAttention、CUDA Graph

</td>
<td width=”25%” align=”center”>

### 🎯 即时反馈习题

每章配套选择题与动手任务，从”看懂”走到”能改”

</td>
<td width=”25%” align=”center”>

### 🤖 自动部署

GitHub Actions 构建 + GitHub Pages 发布，提交代码即上线

</td>
</tr>
</table>

---

## 📖 教程大纲

### 第一部分 · 建立全局认识

| 章节 | 标题 | 核心概念 |
|------|------|---------|
| [00](docs/guide/00-start.md) | 学习路线与运行环境 | 概念轨 / 源码轨 / 运行轨 |
| [01](docs/guide/01-first-inference.md) | 从 Prompt 到第一个 Token | `generate()` → `step()` → 五阶段流程 |
| [02](docs/guide/02-architecture.md) | 读懂整体架构 | 7 大模块数据流全景图 |
| [03](docs/guide/03-sequence.md) | Sequence 状态机 | WAITING / RUNNING / FINISHED 生命周期 |

### 第二部分 · 调度与内存

| 章节 | 标题 | 核心概念 |
|------|------|---------|
| [04](docs/guide/04-scheduler.md) | Scheduler 与连续批处理 | 连续批处理 vs 静态批处理 |
| [05](docs/guide/05-kv-cache.md) | 分页 KV Cache | PagedAttention 块分配策略 |
| [06](docs/guide/06-prefix-cache.md) | Prefix Cache | 前缀命中率与缓存失效边界 |
| [07](docs/guide/07-prefill-decode.md) | Prefill 与 Decode 分离 | 两阶段执行模型 |

### 第三部分 · GPU 执行与扩展

| 章节 | 标题 | 核心概念 |
|------|------|---------|
| [08](docs/guide/08-attention.md) | Attention 与缓存写入 | FlashAttention 融合内核 |
| [09](docs/guide/09-sampling.md) | Sampling 采样 | Greedy / Temperature / Top-K / Top-P |
| [10](docs/guide/10-tensor-parallel.md) | Tensor Parallel | 矩阵切分与 All-Reduce 通信 |
| [11](docs/guide/11-cuda-graph.md) | CUDA Graph | 捕获 Kernel 启动消除 CPU 开销 |
| [12](docs/guide/12-capstone.md) | 综合项目与 Benchmark | 可验证的推理引擎改造 |

---

## 🚀 快速开始

### 方式一：互动实验（无需 GPU）

直接在浏览器体验 13 个交互式场景，理解调度、KV Cache、Prefix Cache 等核心概念。

👉 [打开教程网站](https://lora-sys.github.io/nano-vllm-interactive-guide/)

### 方式二：源码阅读（需要 Python 环境）

```bash
# 1. 克隆仓库
git clone https://github.com/lora-sys/nano-vllm-interactive-guide.git
cd nano-vllm-interactive-guide

# 2. 安装依赖
npm install

# 3. 本地开发
npm run docs:dev

# 4. 质量检查
npm run check
```

### 方式三：真实运行（需要 CUDA 环境）

```bash
# 创建虚拟环境
python3.11 -m venv .venv
source .venv/bin/activate
pip install -U pip

# 安装 nano-vLLM
pip install git+https://github.com/GeeeekExplorer/nano-vllm.git

# 下载示例模型
pip install -U huggingface_hub
hf download Qwen/Qwen3-0.6B --local-dir ~/huggingface/Qwen3-0.6B

# 运行自检
python examples/check_runtime.py
```

---

## 📊 项目统计

<div align=”center”>

| 指标 | 数据 |
|------|------|
| 📝 教程章节 | 13 章 |
| 🧪 互动实验 | 13 个 |
| 🎨 SVG 插图 | 13 张 |
| 💻 代码仓库 | [GeeeekExplorer/nano-vllm](https://github.com/GeeeekExplorer/nano-vllm) |
| 📄 许可证 | [MIT](https://opensource.org/licenses/MIT) |
| 🏗️ 构建工具 | [VitePress](https://vitepress.dev) v1.6 |
| ⚡ 框架 | [Vue](https://vuejs.org) 3.5 + Node.js 22 |

</div>

---

## 🎯 核心机制图解

```mermaid
graph LR
    A[Prompt] --> B[Tokenizer]
    B --> C[Sequence]
    C --> D[Scheduler]
    D --> E{Phase}
    E -->|Prefill| F[ModelRunner]
    E -->|Decode| F
    F --> G[Attention]
    G --> H[KV Cache]
    H --> I[Sampler]
    I --> J{Finished?}
    J -->|No| D
    J -->|Yes| K[Output]

    style A fill:#7c5cff
    style K fill:#40e0d0
    style H fill:#ffd166
```

---

## 📁 项目结构

```
nano-vllm-interactive-guide/
├── docs/
│   ├── guide/                 # 13 个教程章节
│   ├── public/
│   │   ├── labs/              # 13 个独立 HTML 互动实验
│   │   ├── illustrations/     # 13 张抽象 SVG 教学插图
│   │   └── favicon.svg
│   └── .vitepress/            # VitePress 配置
├── scripts/                   # 质量检查脚本
├── examples/                  # nano-vLLM 运行环境自检
├── .github/workflows/         # GitHub Actions 自动部署
├── package.json
└── README.md
```

---

## 🎨 为什么选择这个教程？

### 传统教程的痛点

- ❌ 直接从 `scheduler.py` 或 `block_manager.py` 开始，缺乏心智模型
- ❌ 需要 GPU 才能实践，门槛过高
- ❌ 代码片段过长，难以快速理解关键状态变化
- ❌ 抽象概念难以可视化

### 本教程的优势

- ✅ **先建立直觉**：13 个纯 HTML 实验，不依赖 GPU
- ✅ **再读源码**：每章都链接到具体文件，强调关键状态变化
- ✅ **即时验证**：选择题 + 动手任务，学完就能用
- ✅ **分层学习**：概念轨 / 源码轨 / 运行轨，适配不同硬件条件

---

## 🔧 内容更新原则

1. **先确认上游源码变化**，再修改教程
2. **所有机制说明都链接到具体文件**，不用模糊的”源码里”
3. **每个新章节必须包含** `<HtmlLab>` 与 `<ExerciseCard>`
4. **互动实验必须明确区分**”概念模拟”和”真实模型执行”
5. **性能数字必须记录**硬件、模型、版本与工作负载

> [!IMPORTANT]
> 本教程是社区学习项目，不是 [GeeeekExplorer/nano-vllm](https://github.com/GeeeekExplorer/nano-vllm) 的官方文档。上游项目持续变化，请以源码主分支为最终依据。

---

## 🤝 贡献与社区

欢迎加入我们的社区，分享学习心得、提问和贡献内容！

### 💬 社区渠道

- **GitHub Discussions**：[加入讨论](https://github.com/lora-sys/nano-vllm-interactive-guide/discussions)
  - 💡 [Ideas](https://github.com/lora-sys/nano-vllm-interactive-guide/discussions/categories/ideas) - 新实验建议、改进建议
  - ❓ [Q&A](https://github.com/lora-sys/nano-vllm-interactive-guide/discussions/categories/q-a) - 学习问题和概念澄清
  - 🎨 [Show and Tell](https://github.com/lora-sys/nano-vllm-interactive-guide/discussions/categories/show-and-tell) - 分享你的学习成果
  - 📢 [Announcements](https://github.com/lora-sys/nano-vllm-interactive-guide/discussions/categories/announcements) - 公告和更新

### 🐛 贡献方式

- 📖 修正源码解释或文档错误
- 🐛 报告学习过程中的困惑点
- ✨ 提议新实验或改进现有实验
- 📊 分享可复现的 benchmark 结果
- 🔄 更新上游版本差异说明

👉 [查看贡献指南](CONTRIBUTING.md) · [提交 Issue](https://github.com/lora-sys/nano-vllm-interactive-guide/issues)

---

## 📜 License

本项目代码与内容采用 [MIT License](https://opensource.org/licenses/MIT)。

上游 [nano-vLLM](https://github.com/GeeeekExplorer/nano-vllm) 同样采用 MIT License，版权归原作者所有。

---

<div align=”center”>

**用互动实验读懂大模型推理引擎** ⚡

[开始学习](https://lora-sys.github.io/nano-vllm-interactive-guide/guide/00-start) · [源码地图](docs/reference/source-map.md) · [GitHub](https://github.com/lora-sys/nano-vllm-interactive-guide)

Made with ❤️ by [lora-sys](https://github.com/lora-sys)

</div>
