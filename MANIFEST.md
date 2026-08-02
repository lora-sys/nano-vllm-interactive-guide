# 交付清单

- 13 个中文教程章节：`docs/guide/00-start.md` 至 `12-capstone.md`
- 13 个独立纯 HTML 互动实验：`docs/public/labs/`
- 13 张抽象 SVG 教学插图：`docs/public/illustrations/`
- 3 个 VitePress 互动组件：HTML iframe、习题卡、课程进度
- 本地全文搜索、深色模式、移动端响应式布局
- GitHub Pages 自动部署工作流
- Pull Request 内容质量工作流
- 环境自检脚本、内容完整性检查脚本
- README、部署说明、贡献指南、AGENTS.md、CLAUDE.md、MIT License

## 已执行检查

- 每章均含 `<HtmlLab>` 与 `<ExerciseCard>`
- 每个 lab 都是独立 HTML，且不依赖外部 CDN
- 所有 lab 内联 JavaScript 均通过语法解析
- Python 环境检查脚本通过 `py_compile`
- GitHub Actions YAML 可解析
- 内部章节链接、lab 路径和插图路径存在
