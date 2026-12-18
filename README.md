# LinhaiShen's personal site

[linhaishen.github.io](https://linhaishen.github.io/) — Hexo and GitHub Pages.

## Edit and publish online

1. Open the repository on GitHub, or [github.dev](https://github.dev/LinhaiShen/linhaishen.github.io).
2. On the `main` branch, edit Markdown in `source/_posts/`, the resume in `source/resume/`, or the existing theme files. New posts can use `scaffolds/post.md` as a template (include a title and date). Commit the changes to `main`.
3. The Pages workflow installs the locked npm dependencies, audits them, builds and checks the static output, and deploys it directly to GitHub Pages. No local synchronization or deployment key is needed. Check the Actions tab for the publishing result.

The Pages publishing source must be set to **GitHub Actions**. Pull requests build and validate without deploying. A successful main-branch push deploys automatically.

## Optional preview in Codespaces

Use Node.js 24 from `.nvmrc`, run `npm ci --ignore-scripts`, then `npm run server` for a preview or `npm run build` followed by `npm run check`. Do not commit generated `public/` files or local credentials.

The existing Landscape layout is preserved. Edit `themes/landscape/source/css/style.css` for styling; it is the precompiled original stylesheet. The old Stylus sources remain for reference (the entry is `_style.styl`), but are no longer a build dependency. jQuery is supplied from npm so Dependabot and npm audit can monitor it; the historical asset URL serves the same updated file as `js/jquery.min.js`.

The old Hexo Admin and SSH deployment workflow have been removed. Any credentials previously committed publicly should be treated as exposed and not reused.
