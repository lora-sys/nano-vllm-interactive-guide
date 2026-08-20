# Upstream Compatibility

This repository is an independent, community-maintained learning guide for [`GeeeekExplorer/nano-vllm`](https://github.com/GeeeekExplorer/nano-vllm). It is **not** official upstream documentation and does not automatically track every upstream commit.

## Teaching baseline

| Field | Value |
|---|---|
| Upstream repository | [`GeeeekExplorer/nano-vllm`](https://github.com/GeeeekExplorer/nano-vllm) |
| Upstream branch | `main` |
| Verified commit | [`bb823b3e06983d71485a8e1f23715ebd87d98ef8`](https://github.com/GeeeekExplorer/nano-vllm/commit/bb823b3e06983d71485a8e1f23715ebd87d98ef8) |
| Upstream commit date | 2026-04-26 UTC |
| Last guide review | 2026-08-20 |
| License | Both projects publish MIT-licensed source; read each repository's `LICENSE` file. |

The guide maps its chapters to verifiable upstream paths, including `engine/scheduler.py`, `engine/block_manager.py`, `engine/model_runner.py`, `layers/attention.py`, `layers/sampler.py`, and the tensor-parallel layers. The complete chapter-to-source mapping and teaching boundaries are available in the published [compatibility reference](https://lora-sys.github.io/nano-vllm-interactive-guide/reference/upstream-compatibility).

> **Teaching boundary.** Browser labs and teaching traces are conceptual learning artifacts, not real CUDA traces, production configuration, or benchmark evidence. When this guide differs from upstream, the current upstream source code and a reproducible runtime experiment are authoritative.

## Maintainer update rule

When upstream changes Scheduler, BlockManager, ModelRunner, Attention, Sampler, or parallel layers, re-check affected chapters before claiming compatibility. Record unresolved differences in an Issue; do not imply silent synchronization. Any performance measurement must disclose hardware, model, version, workload, and reproducible commands.
