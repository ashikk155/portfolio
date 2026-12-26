# Ashik Tomy, portfolio

Next.js site where one particle cloud rebuilds itself into a scene for each chapter.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Where things live
- `src/content/site.ts`: every fact, date, link and colour on the home page. Edit this first.
- `src/app/projects/*/page.tsx`: the two case studies.
- `src/components/ParticleStage.tsx`: scrolling, colours and the canvas.
- `src/components/shapes.ts` and `shader.ts`: what the particles draw and how they move.
- `public/resume.pdf`: the résumé visitors download.
