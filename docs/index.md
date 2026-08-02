---
layout: home

hero:
  name: "从零读懂 nano-vLLM"
  text: "用互动实验读懂大模型推理引擎"
  tagline: 面向开发者与初学者。先通过纯 HTML 场景建立直觉，再回到约 1,200 行 Python 源码，理解调度、分页 KV Cache、Prefix Cache、Attention、Tensor Parallel 与 CUDA Graph。
  image:
    src: /illustrations/02-architecture.svg
    alt: nano-vLLM 推理引擎抽象架构图
  actions:
    - theme: brand
      text: 开始第一节
      link: /guide/00-start
    - theme: alt
      text: 查看源码地图
      link: /reference/source-map

features:
  - icon: 🧭
    title: 小白也能进入
    details: 每章先回答“为什么”，再看最小代码与上游文件，不要求一开始就懂 CUDA。
  - icon: 🧪
    title: 13 个 HTML 互动实验
    details: 调度队列、KV Block、前缀命中、采样概率、矩阵切分和 CUDA Graph 都可直接操作。
  - icon: 🧩
    title: 每章课后习题
    details: 选择题即时反馈，动手任务引导你从“看懂”走到“能改”。
  - icon: 🚀
    title: GitHub Pages 自动部署
    details: 推送 main 分支后由 GitHub Actions 构建并发布，仓库名可任意修改。
---

<CourseProgress />

## 这本教程解决什么问题？

很多 nano-vLLM 解读会直接从 `scheduler.py` 或 `block_manager.py` 开始，但初学者缺少三个关键心智模型：**请求如何流动、KV Cache 为什么要分页、Prefill 与 Decode 为什么要分开优化**。本书将这些机制变成可操作的网页实验，再把每个交互映射回真实源码。

> [!IMPORTANT]
> 本教程是社区学习项目，不是 `GeeeekExplorer/nano-vllm` 的官方文档。上游项目持续变化，请以源码主分支为最终依据。
