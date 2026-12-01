# clement.chapard.com

My personal website: projects, experience and contact details, in English and French.

Built with Next.js (static export) and Tailwind CSS, and deployed to GitHub Pages by the workflow in `.github/workflows/nextjs.yml` on every push to `main`.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Where things live

| Path | Content |
| --- | --- |
| `src/lib/i18n/en.ts`, `src/lib/i18n/fr.ts` | All page text, one file per language |
| `src/lib/redteam-data.ts` | Scores shown in the jailbreak heatmap (from [JailbreakLLM](https://github.com/CLEMS3/JailbreakLLM)) |
| `src/lib/links.ts` | Email, LinkedIn and GitHub links |
| `src/components/` | Page sections |
