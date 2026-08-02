# GitHub Pages 部署

## 方法 A：脚本自动创建仓库

```bash
gh auth login
bash scripts/publish-github.sh YOUR_GITHUB_USERNAME nano-vllm-interactive-guide
```

## 方法 B：网页创建空仓库后手动推送

```bash
git init
git branch -M main
git add .
git commit -m "feat: initial interactive guide"
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO.git
git push -u origin main
```

进入 GitHub：`Settings → Pages → Source → GitHub Actions`。

`docs/.vitepress/config.mts` 会从 `GITHUB_REPOSITORY` 自动计算 base path：

- 普通项目页：`/YOUR_REPO/`
- `username.github.io` 用户站点：`/`
- 本地开发：`/`

因此仓库重命名后通常不需要改配置。
