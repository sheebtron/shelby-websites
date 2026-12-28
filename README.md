# Shelby's website

Next.js (App Router) site with three pages:

| Route        | Page                                                           |
| ------------ | -------------------------------------------------------------- |
| `/`          | Portfolio                                                      |
| `/media-kit` | Creator media kit                                              |
| `/rate-card` | Creator rate card: `noindex`, and not linked from other pages  |

## Development

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

## Updating content

Most content lives in `src/data/`: `experience.ts`, `projects.ts`, `creative-work.ts`,
`media-kit.ts` (metrics, posts and snapshot dates) and `rate-card.ts`. Images are in
`public/images/`.

The PDFs in `public/rate-card/` are static exports. Regenerate them when rates or styling change.

Each page has its own root layout (`src/app/(portfolio)`, `(media-kit)`, `(rate-card)`) because
their global stylesheets define conflicting rules. Keep them separate.
