# Shelby's portfolio

Next.js (App Router) site, live at [shelby.work](https://shelby.work). The media kit and rate
card are a separate project at [sheebaverse.media](https://sheebaverse.media); their old URLs
redirect there.

## Development

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

Most content lives in `src/data/`: `experience.ts`, `projects.ts` and `creative-work.ts`. Images
are in `public/images/`. Deploy with `vercel deploy --prod`.
