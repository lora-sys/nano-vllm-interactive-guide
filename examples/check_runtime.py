"""Non-destructive environment check for the nano-vLLM learning track."""
from __future__ import annotations

import importlib.util
import platform
import sys
from pathlib import Path


def has_module(name: str) -> bool:
    return importlib.util.find_spec(name) is not None


def main() -> int:
    print("nano-vLLM runtime preflight")
    print("=" * 32)
    print(f"Python: {sys.version.split()[0]} ({sys.executable})")
    print(f"OS: {platform.platform()}")
    print(f"Python supported by upstream metadata: {sys.version_info[:2] >= (3, 10) and sys.version_info[:2] < (3, 13)}")

    packages = ["torch", "triton", "transformers", "flash_attn", "xxhash", "nanovllm"]
    for package in packages:
        print(f"{package:14} {'OK' if has_module(package) else 'MISSING'}")

    if has_module("torch"):
        import torch
        print(f"torch version: {torch.__version__}")
        print(f"CUDA available: {torch.cuda.is_available()}")
        if torch.cuda.is_available():
            print(f"CUDA device count: {torch.cuda.device_count()}")
            for idx in range(torch.cuda.device_count()):
                print(f"  [{idx}] {torch.cuda.get_device_name(idx)}")

    model = Path.home() / "huggingface" / "Qwen3-0.6B"
    print(f"Example model path: {model} ({'FOUND' if model.is_dir() else 'NOT FOUND'})")
    print()
    print("This script does not install or modify anything.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
