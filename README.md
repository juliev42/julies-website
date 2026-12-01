# Julie Vaughn · juliev.xyz

The site uses TypeScript, pre-rendered HTML, and a Canvas 2D hero. A small Worker supplies the Writing archive. There are no runtime package dependencies.

Use Node 22 or later.

```sh
npm ci
npm run dev
npm run lint
npm test
```

`npm run dev` builds the site and starts the local server on port 4173. Run it again after editing, or run `npm run build` and `npm run preview` separately. The build writes static assets and prerendered pages to `dist/client` and a Worker entry point to `dist/server/index.js`.

For Vercel, import this repository with the root directory set to the repository root. The checked-in [vercel.json](vercel.json) selects the Other preset, runs `npm run build`, and serves `dist/client`. Create a deployment from the commit with that file. Vercel deploys [api/writing.ts](api/writing.ts) as the newsletter endpoint. For Worker hosting, use `dist/server/index.js` for both pages and the endpoint.

| To edit | File |
| --- | --- |
| Homepage introduction, wordmark, featured essays, and contact links | [src/content/site.ts](src/content/site.ts) |
| Search titles and descriptions, social previews, and identity markup | [src/content/seo.ts](src/content/seo.ts) |
| About text and photographs | [src/content/site.ts](src/content/site.ts) |
| Elsewhere introduction, photos, and personal links | [src/content/elsewhere.ts](src/content/elsewhere.ts) |
| Project rows and project detail pages | [src/content/projects.ts](src/content/projects.ts) |
| Publications, talks, communities, academic work, earlier projects, and awards | [src/content/research.ts](src/content/research.ts) |
| Newsletter feed URL and settings | [src/content/writing.ts](src/content/writing.ts) |
| Optional native essays | [src/content/writing/](src/content/writing/) |
| Typography, colors, breakpoints, and spacing | [public/assets/site.css](public/assets/site.css) |

To add a project, append an entry with a unique slug, title, role, and summary to `projects`. Use `sections` for a narrative with custom headings and paragraphs, or the problem, contribution, and outcomes fields for a shorter entry. The build adds the project to the homepage, Work page, and sitemap. To add a publication, append an entry with a slug, title, citation detail, and link to `publications` in `research.ts`. Add the publication slug to a project's `publications` array to display it on that project page.

The Writing page renders the Substack archive in its initial HTML when the feed is available at build time, then refreshes from `/api/writing`. The Worker refreshes the RSS snapshot after 30 minutes and can serve the last successful snapshot for up to seven days. The first two featured essays appear on the homepage, all featured essays appear on the Writing page, and the archive skips duplicates.

The simulation coefficients and grid dimensions are in [resilienceSimulation.ts](src/lib/resilienceSimulation.ts). Adjust strand count, curve shape, blue and gold colors, and maximum pixel ratio in [resilienceRenderer.ts](src/lib/resilienceRenderer.ts). Pointer strength and animation lifecycle are in [hero.ts](src/client/hero.ts).

Replace [julie-vaughn-cv.pdf](public/assets/julie-vaughn-cv.pdf) to update the CV. The email is displayed as obfuscated text. Set `about.portrait` in [site.ts](src/content/site.ts) to display a portrait on About.

## Search and domains

The canonical host is `https://www.juliev.xyz`. Keep `www.juliev.xyz` as the production domain and `juliev.xyz` redirecting to it in Vercel. Keep `julies-website-phi.vercel.app` attached to the project so the permanent redirect in [vercel.json](vercel.json) can forward each old URL to its corresponding path. After deploying, confirm `/` and `/about` return 200 on `www` and the other hosts send a permanent redirect to `www`.

In [Google Search Console](https://search.google.com/search-console/), add a Domain property for `juliev.xyz` and verify it using the DNS TXT record Google provides. Submit `https://www.juliev.xyz/sitemap.xml` under Sitemaps. Use URL Inspection on `https://www.juliev.xyz/` and `/about`, test the live URLs, and request indexing. The sitemap and robots file are generated on build. Keep unpublished photo previews and the 404 page out of the sitemap.

## Editing Elsewhere

In [elsewhere.ts](src/content/elsewhere.ts), add a `personalPhotos` entry with a unique WebP filename, the original filename stem, alt text, collection, and `order`. Captions, year, natural width and height, and a smaller WebP are optional. Set `featured` for a lead image. Place approved WebPs in `public/images/elsewhere/`. The build serves only files associated with entries marked `published: true`.

Keep originals and unpublished WebPs in `private/elsewhere/`. That folder is excluded from Git and Vercel CLI uploads. Run `npm run preview:private-elsewhere` and open `http://127.0.0.1:4173/elsewhere` to see images marked Private. Preview only includes drafts with a local WebP that matches `src`. To publish an individual photo, copy its approved WebP and any listed smaller copy into `public/images/elsewhere/`, set its own `published` flag to `true`, then build. To withhold an image, set its flag to `false` and keep the files in `private/elsewhere/`.

Add an entry to `personalLinks` with a title, URL, and optional comment to show it under Things I like. That section appears after you add the first link.
