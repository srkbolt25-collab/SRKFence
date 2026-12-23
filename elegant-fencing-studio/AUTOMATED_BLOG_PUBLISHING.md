# Authenticated GitHub blog publishing

The production branch is `clean-recovery`. Website articles are rendered
from the existing MongoDB Published/Draft records, historical guides and
the repository-managed article index. Nothing changes for existing articles.
The workflow uses the authorised GitHub connection; it does not call the
website admin mutation endpoints or require storing API credentials.

For each scheduled article:

1. Read the current branch HEAD, live blog and sitemap, existing repository
   index and topic register. Select a genuinely distinct topic and unique slug.
2. Create `content/automated-blog-posts/<slug>.json` using the fields listed
   below. HTML content is sanitised by the same normaliser as DB articles.
3. Generate a real, accurate, branded 828×466 WebP banner; place the binary
   file at `public/blog/automated/<slug>.webp`.
4. Add an import (e.g. `import article01 from './<slug>.json';`) and append that
   imported record to the array in `content/automated-blog-posts/index.ts`.
   Preserve all prior imports and records. Do not insert sample or draft records.
5. Verify title/slug, publication date, exact banner path, article word count,
   working internal/external source links and metadata. Commit all three files
   atomically against the latest branch HEAD via the authenticated GitHub
   connection; do not force push. Inspect unexpected HEAD changes before retry.
   Existing Vercel integration handles deployment.
6. Check live `https://www.srkfencing.com/blog/<slug>` (status 200, real article
   HTML, self canonical, BlogPosting JSON-LD, image), blog listing link and
   sitemap. Only then share the live link. If deployment fails, report it and
   do not share or silently create another article.

Required JSON fields: `slug`, `title`, `description`, `image` (the local
banner path), `category`, `readTime`, `date` (YYYY-MM-DD),
`updatedAt` (ISO timestamp), `content` (HTML body, no duplicate H1),
`keywords` (comma-separated string), `metaTitle`, `metaDescription`,
`status` ("Published"). All except content are metadata.

Repository-managed entries are not inserted in MongoDB or edited from the
existing admin listing. To edit/unpublish one, update/remove its repository
record and index using an authorised commit. Existing MongoDB entries or
historical slugs always take precedence, including database drafts.
