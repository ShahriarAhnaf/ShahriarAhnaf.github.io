# Ahnaf Shahriar — Personal portfolio

Live site: https://shahriarahnaf.github.io/

This repository contains the editable React/TypeScript source. Vinext builds it into a fully static site for GitHub Pages. No application server is needed in production.

## Where to edit

| Change | File |
| --- | --- |
| Headline, project cards, about text, social links, résumé URL, footer | `app/page.tsx` |
| Companies, roles, dates, logos, expandable experience descriptions | `app/experience.tsx` |
| Colors, spacing, typography sizes, responsive layouts | `app/globals.css` |
| Browser title, description, font families | `app/layout.tsx` |
| Search sitemap and crawler rules | `scripts/finalize-static.mjs`, `public/robots.txt` |
| Photos and project images | `public/images/` |
| Company logos | `public/images/companies/` |
| Favicon | `public/favicon.svg` |
| Automatic build and publishing | `.github/workflows/pages.yml` |

Assets in `public/` use root URLs: `public/images/ahnaf.jpg` becomes `/images/ahnaf.jpg`.
The main résumé links use the `embedded` branch PDF, last updated February 26, 2026. Update the URL and date labels in `app/page.tsx` when replacing it. Older experience citations retain their May 2025 source.

## Local development

Use Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by the development server. Changes appear automatically.

## Build and preview the static site

```sh
npm run build
npm start
```

The output is `dist/client/`. `npm start` serves it at http://localhost:3000 using Python 3.
Generated files and dependencies are ignored by Git; edit source files rather than build output.

## Publishing

Push source changes to `main`. The **Build and deploy portfolio** GitHub Actions workflow installs the locked dependencies, checks TypeScript, builds the static site, and publishes it to GitHub Pages. It can also be run manually from the Actions tab.

GitHub Pages uses **GitHub Actions** as its publishing source. There is no manual copying and the old `gh-pages` branch is no longer used. A failed build leaves the previously published site available.

`.openai/hosting.json` records the original Sites project and static output directory; GitHub Pages deployment does not require Sites credentials. `CONTENT_SOURCES.md` documents the portfolio's factual sources and image origins.

The publishing repository is https://github.com/ShahriarAhnaf/ShahriarAhnaf.github.io. Local edits become public only after they reach its `main` branch and the Pages workflow succeeds. Check the workflow and live article URLs after publishing.

The former Hugo site and the earlier prebuilt-only version remain in Git history.

## Publish a Markdown blog post

1. Copy `content/posts/post-template.md` to `content/posts/your-post-name.md` (or use **Add file → Create new file** on GitHub).
2. Fill in the title, quoted date (`"2026-09-06"`), and description at the top. Write the article underneath the second `---`.
3. Set `draft: false` when ready. Drafts stay out of the site and its generated public files.
4. Commit to `main`. Once the Pages workflow finishes, the post appears at `/blog/your-post-name/` and in the **Writing** list, newest first.

The filename becomes the permanent URL: use lowercase words separated by hyphens. Avoid renaming published files unless you also arrange redirects. Titles, dates, and descriptions are required for published posts; invalid metadata fails the build rather than publishing a broken page.

Markdown supports headings, links, images, quotes, lists, fenced code blocks, and GitHub-style tables. Raw HTML is not executed. Put images under `public/images/blog/` and refer to them as `![Alt text](/images/blog/image.jpg)`. No CMS or server is required. The old Hugo post is preserved as an unpublished draft.

The sitemap includes the homepage, Writing index, and published posts automatically. Draft posts stay out of it. Homepage project cards link to the related writeup when one exists; source-code links remain in the articles.

## Analytics and Search Console

Search Console verification is in `app/layout.tsx`. It verifies site ownership but does not record visits.

Google Analytics uses Measurement ID `G-66B00THC9M`; the Google tag is in `app/layout.tsx` and loads on every page. Navigation uses regular page loads, so each blog URL receives its own page view without duplicate manual events. In GA4, use Reports → Engagement → Pages and screens to compare posts by page path, views, active users, and engagement. Use Realtime to check initial visits (ad blockers can prevent collection). The Google Analytics MCP is installed locally in Codex for reading reports; it does not install the tracking tag or create a GA4 property. Connecting MCP reports also requires Google authentication and a Cloud project with the Analytics Admin and Data APIs enabled. Never commit Google credentials to this repository.
