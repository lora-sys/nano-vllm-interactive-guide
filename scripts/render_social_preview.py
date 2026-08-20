from pathlib import Path

import cairosvg

root = Path(__file__).resolve().parents[1]
source = root / "docs/public/social/nano-vllm-interactive-guide-preview.svg"
target = root / "docs/public/social/nano-vllm-interactive-guide-preview.png"

cairosvg.svg2png(
    url=str(source),
    write_to=str(target),
    output_width=1280,
    output_height=640,
)
print(target)
