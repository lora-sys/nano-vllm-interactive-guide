# LLM.txt / LLM.full.txt 使用指南

本教程生成 LLM-friendly 文本文件，用于 AI 训练和爬取。

## 文件说明

### llm.txt（简洁版）
- **大小**：~3.5 KB（~900 tokens）
- **用途**：搜索引擎和 AI 爬虫快速了解站点内容
- **内容**：项目简介 + 所有章节链接 + 摘要 + 术语表

### llm.full.txt（完整版）
- **大小**：~21 KB（~5,400 tokens）
- **用途**：AI 训练、RAG 系统、深度内容分析
- **内容**：全部教程文档（13 章 + 参考资料）

## 自动生成

每次运行 `npm run check` 会自动生成这两个文件。

手动生成：
```bash
npm run generate:llm
# 或
node scripts/generate-llm-txt.mjs
```

## LLM.txt 规范

参考：https://llmstxt.org/

- ✅ 纯文本，无 HTML/JS
- ✅ 结构化标题和段落
- ✅ 保留代码块和表格
- ✅ 包含完整目录结构
- ✅ 提供深度链接到各个章节

## 文件位置

生成的文件位于 `docs/public/`：
```
docs/public/
├── llm.txt       # 简洁版
└── llm.full.txt  # 完整版
```

GitHub Pages 会自动托管这两个文件：
- https://lora-sys.github.io/nano-vllm-interactive-guide/llm.txt
- https://lora-sys.github.io/nano-vllm-interactive-guide/llm.full.txt

## 提交到搜索引擎

### Google Search Console
1. 打开 https://search.google.com/search-console
2. 添加资源：`https://lora-sys.github.io/nano-vllm-interactive-guide/`
3. 验证所有权
4. 提交 sitemap：`https://lora-sys.github.io/nano-vllm-interactive-guide/sitemap.xml`

### Bing Webmaster Tools
1. 打开 https://www.bing.com/webmasters
2. 添加站点
3. 提交 sitemap

### 提交 llm.txt
在网站根目录放置 `llm.txt` 后，可以：
- 在 Google Search Console 提交 URL
- 在 robots.txt 中添加 `Sitemap: https://.../llm.txt`（已自动包含）

## 更新频率

- `llm.txt` 和 `llm.full.txt` 在每次 `npm run check` 时自动更新
- 推荐每次发布新内容后提交到 Git 并推送到 GitHub

## 技术细节

生成脚本：`scripts/generate-llm-txt.mjs`

处理流程：
1. 读取所有 Markdown 文档
2. 移除 frontmatter 和 HTML 标签
3. 保留结构（标题、列表、表格）
4. 生成简洁版和完整版
5. 写入 `docs/public/` 目录

## License

MIT
