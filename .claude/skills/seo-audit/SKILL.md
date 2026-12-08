---
name: seo-audit
description: Check witthandel.de for search-engine problems and fix them – titles, descriptions, canonical / hreflang (DE + EN), structured data, sitemap, robots, broken links, page weight. Use when Harry asks about SEO, Google, being found, or after adding or renaming a page.
---

# SEO check for witthandel.de

A static site (GitHub Pages, `CNAME` www.witthandel.de), German pages with English twins under `/en/`. The site
deliberately does not name Amazon – keep it that way in titles and descriptions.

## Check every page in `sitemap.xml` (live site and the files)
1. **Title** 30–60 characters, says what the page offers (not only "Für Marken"), ends with "– Witt Handel".
2. **Meta description** 110–155 characters (Google cuts longer ones), one clear promise, no claim the page doesn't make.
   `og:description` may stay longer; `og:title` / `twitter:title` = the title.
3. **Canonical** = the page's own www address with trailing slash; **hreflang** de + en pointing at each other's twin.
4. Exactly **one h1**; `lang` on `<html>`; every `img` has `alt` (empty for decoration).
5. **Structured data** (JSON-LD): Organization with `@id` `https://www.witthandel.de/#org` on the home pages; Service
   (brand page) or WebPage (supplier page) plus BreadcrumbList on sub-pages, pointing to that `@id`. Must parse as JSON.
6. **Sitemap** lists only indexable pages (no `noindex` pages such as Impressum / Datenschutz / redirects), www
   addresses, `lastmod` updated when a page changes. **robots.txt** allows all and names the sitemap.
7. Internal links all answer 200; the 404 page answers 404.
8. Page weight: HTML under ~40 KB, fonts preloaded, images sized.

## Fix and hand over
Fix in a branch, one PR to `main` with What / Why / What Harry must do / How to check. Keep the look unchanged unless
asked. After the merge Harry can ask Google to re-read the sitemap in Search Console (Sitemaps → submit
`https://www.witthandel.de/sitemap.xml`).
