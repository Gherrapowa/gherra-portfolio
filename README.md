# Gherra Portfolio — Progetti & Vibe Coding

Portfolio minimalista **mobile-first** realizzato in **React + Vite** per presentare i miei progetti reali nati con il **vibe coding** insieme a **Claude**, **ChatGPT** e **Gemini**.

- **Sito online:** https://ai-portfolio-liart-three.vercel.app
- **Progetto in vetrina:** [Webcam Remota](https://ai-portfolio-liart-three.vercel.app/progetti/webcam-remota) (download ospitato su [GitHub Releases](https://github.com/Gherrapowa/gherra-portfolio/releases/latest) per azzerare il consumo di banda su Vercel).

## Avvio locale

```bash
npm install
npm run dev
```

## Come aggiungere un nuovo progetto

1. Salva logo e screenshot (formato consigliato **16:10**) in `public/projects/<id>/`.
2. Aggiungi il nuovo oggetto in [`src/data/projects.js`](src/data/projects.js) con `isExample: false`.
3. Se il progetto include un file scaricabile pesante (es. `.zip` o `.exe`), pubblicalo su **GitHub Releases** invece di metterlo in `public/`.
4. Esegui `npm run build` e fai push su GitHub (oppure `vercel --prod`).

## Struttura

- `src/data/siteConfig.js` — nome del sito, titolo, sottotitolo e contatti pubblici.
- `src/data/projects.js` — elenco dei progetti pubblicati.
- `src/pages/WebcamRemotaPage.jsx` — pagina vetrina dedicata in tema scuro.
- `src/pages/HomePage.jsx` — galleria responsive con filtri AI e scroll infinito automatico al crescere dei progetti.
