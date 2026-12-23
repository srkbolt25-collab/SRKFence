# SRK Fence — technical blog SEO update

## Scope
- Blog list and article pages render on the server using the existing MongoDB `srkfence_db.blog` collection; the 16 legacy guides are retained verbatim in `lib/blog-legacy.ts`.
- Listing links, recent/related/previous/next links and the listing's ItemList are built from the same published dataset as the article route and dynamic sitemap.
- Every published article uses its own existing slug, canonical `https://www.srkfencing.com/blog/<slug>`, saved SEO title and description, Open Graph article metadata, BlogPosting, WebPage and BreadcrumbList JSON-LD. Dates use the stored publication date/modified date, not the request time.
- Existing non-blog sitemap URL collection and robots.txt are retained. Draft-only slugs, invalid slugs and records with no usable article body/title do not get public article routes or sitemap entries. Where a DB-published slug overlaps a legacy guide, the published DB version wins; a draft-only record for a legacy slug suppresses that legacy copy. Duplicate published slugs resolve to the newest created record.
- Routes are dynamic, so later admin publishes/updates/unpublishes are visible on fresh requests without a new build. A DB failure is not silently treated as an empty blog catalog in production. Local development without a MongoDB URI can still render the 16 legacy guides.
- A maintained HTML sanitizer removes unsafe executable markup in database article bodies before SSR while retaining supported headings, lists, tables, images and hyperlinks. The existing stored text, file assets, database records, other pages and admin write behavior are unchanged. Unsupported inline styling, embeds and unsafe markup are not output. JSON-LD is escaped before embedding in HTML.

## Runtime and deployment
Vercel uses the existing pnpm install/build commands and the updated pnpm-lock.yaml. Node 24.x is pinned (the sanitization dependency requires Node >=22.12). Do not replace or clear the production `MONGODB_URI` environment variable. No database migration or new secrets are required.

## Local validation
On a production build with a **local fake MongoDB service** containing 32 synthetic Published records and one Draft, plus the 16 original guides:
- 48 raw HTML listing links, 48 sitemap article URLs, 48 ItemList URLs, exact set match.
- All 48 article checks passed: HTTP 200, self-canonical, indexability markup, page titles and descriptions, H1, article and breadcrumb schema.
- Nonexistent URL HTTP 404 + noindex. Draft article HTTP 404.
- Unit fixtures verified duplicate slugs, draft-only override, legacy content, remote images, dates, local/remote images and unsafe HTML removal. No test record was written to production.

## Post-deployment
1. Verify the actual Vercel deployment uses this commit and its existing MongoDB connection.
2. Run `python3 scripts/audit-blog-seo.py https://www.srkfencing.com --csv blog-seo-audit.csv` from the Next.js project root to compare every linked article against the fetched XML sitemap and raw HTML. The script does not execute JavaScript and does not submit anything to Google.
3. Check https://www.srkfencing.com/robots.txt and https://www.srkfencing.com/sitemap.xml. Resubmit the sitemap in Google Search Console if appropriate.
4. Inspect newly published URLs using URL Inspection and compare Google's selected canonical vs user-declared canonical. Check Page indexing reports; index status cannot be inferred from technical eligibility alone.
5. The production database and actual Google index were not accessed by local tests. Existing admin API authentication was intentionally not altered by the SEO patch; reviewing admin authorization and draft API access is a separate security task.

## Test commands
```sh
pnpm install --frozen-lockfile
node --import tsx scripts/test-blog-seo.ts
pnpm run build
python3 scripts/audit-blog-seo.py https://www.srkfencing.com --csv blog-seo-audit.csv
```
