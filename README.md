# God3Tier — Personal Portfolio

A responsive dark-themed portfolio built with Next.js and TypeScript, configured for static export and Vercel deployment.

## Included
- Hero, about, selected work, repository index and contact sections
- Search and category filters for 13 public repositories
- Responsive layout and CSS visual effects
- GitHub links for projects; demo links are not shown unless verified

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

The static site is emitted to `out/`.

## Deploy to Vercel
Import this folder/repository into Vercel. Framework preset: Next.js. Build command: `npm run build`. Output directory: `out`.

## Content notes
Repository metadata came from the supplied public GitHub API export. Descriptions are cautious where the export did not include a description. The two homepage URLs in the export could not be independently verified from this environment, so project cards link to GitHub rather than claiming a live demo.
