# Julie Vaughn

Julie Vaughn’s personal website collects projects and research across AI, biology, and healthcare, along with essays and a personal journal. [Visit juliev.xyz](https://www.juliev.xyz/)

The site uses TypeScript, statically generated HTML, and an interactive Canvas 2D animation on the homepage. The Writing page includes featured essays and a Substack archive.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open [localhost:4173](http://127.0.0.1:4173/). Restart the server after edits to rebuild the site.

## Project structure

| Path | What it contains |
| --- | --- |
| [src/content/](src/content/) | Site copy, project and research entries, featured essays, and SEO metadata |
| [src/components/](src/components/) | Page templates and shared markup |
| [src/client/](src/client/) | Homepage animation controls and Writing archive updates |
| [public/assets/site.css](public/assets/site.css) | Typography, layout, and responsive styles |

Run `npm run lint` for type checks and `npm test` to build the site and run the test suite.

The production site runs on Vercel, which runs `npm run build` and serves the generated pages from `dist/client`. [Deployment config](vercel.json)
