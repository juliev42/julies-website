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
| Homepage introduction, wordmark, featured essay, and contact links | [src/content/site.ts](src/content/site.ts) |
| About text and portrait, Elsewhere notes and categories | [src/content/site.ts](src/content/site.ts) |
| Project rows and project detail pages | [src/content/projects.ts](src/content/projects.ts) |
| Publications, talks, communities, academic work, earlier projects, and awards | [src/content/research.ts](src/content/research.ts) |
| Newsletter feed URL and settings | [src/content/writing.ts](src/content/writing.ts) |
| Optional native essays | [src/content/writing/](src/content/writing/) |
| Typography, colors, breakpoints, and spacing | [public/assets/site.css](public/assets/site.css) |

To add a project, append an entry with a unique slug, title, role, and summary to `projects`. Optional fields cover dates, problem, contribution, outcomes, supporting media, and external links. The build adds the project to the homepage, Work page, and sitemap. To add a publication, append an entry with a slug, title, citation detail, and link to `publications` in `research.ts`. Add the publication slug to a project's `publications` array to display it on that project page.

The Writing page requests `/api/writing` on the same origin. The Worker refreshes the Substack RSS snapshot after 30 minutes and can serve the last successful snapshot for up to seven days. The featured article is built into the page, and the archive skips duplicates. If the feed has never loaded successfully, the Writing page still shows the featured essay and links to the newsletter.

The simulation coefficients and grid dimensions are in [resilienceSimulation.ts](src/lib/resilienceSimulation.ts). Adjust strand count, curve shape, blue and gold colors, and maximum pixel ratio in [resilienceRenderer.ts](src/lib/resilienceRenderer.ts). Pointer strength and animation lifecycle are in [hero.ts](src/client/hero.ts).

Replace [julie-vaughn-cv.pdf](public/assets/julie-vaughn-cv.pdf) to update the CV. The email is displayed as obfuscated text. Set `about.portrait` in [site.ts](src/content/site.ts) to display a portrait on About.
