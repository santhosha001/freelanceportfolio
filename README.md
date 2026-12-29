# sandy_editorfrnd portfolio

Portfolio website of a freelance video editor and poster designer.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For the final, fast version:

```bash
npm run build
npm run start
```

## Change the content

- Contact details, links and photos: `src/config/site.ts`
- Videos and posters: `src/data/portfolio.ts`, with the files in `public/videos`, `public/thumbnails` and `public/posters`. A project shows up once its `videoUrl` or `imageUrl` is filled in.
