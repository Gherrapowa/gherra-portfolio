import { galleryProjects } from './projects.js';

const portfolio = __PORTFOLIO_STATS__;
const format = value => value.toLocaleString('it-IT');
const apps = galleryProjects.filter(p => !p.isExample);
const stack = {
  'gherraflix-video-plus': 'Python · JavaScript · Whisper',
  'webcam-remota': 'Python · OpenCV · YOLOX',
  'pc-ghe-builder': 'TypeScript · React · Vite',
};
const projectsBreakdown = apps.filter(p => p.codeStats).map(p => ({
  id: p.id, title: p.title, lines: p.codeStats.lines, files: p.codeStats.files,
  stack: stack[p.id] || p.codeStats.primaryLang, highlight: p.preview?.summary || p.tagline,
  route: p.path || '/progetti/' + p.id, accent: p.theme.accent,
}));
projectsBreakdown.push({
  id: 'gherra-portfolio', title: 'Gherra Portfolio',
  lines: format(portfolio.js + portfolio.css + portfolio.html), files: portfolio.files,
  stack: 'React · Vite · CSS', highlight: 'Il sito che raccoglie le app e le loro schede tecniche.',
  route: '/', accent: '#a1e4ce',
});
const total = projectsBreakdown.reduce((sum, p) => sum + Number(p.lines.replaceAll('.', '')), 0);
const files = projectsBreakdown.reduce((sum, p) => sum + p.files, 0);

// Stime ricavate dalle percentuali delle due schede storiche. Gherraflix video+ e sito sono misurati.
const counts = {
  'TypeScript / TSX': 0, 'JavaScript / JSX': portfolio.js + 539,
  CSS: portfolio.css + 314, Python: 966, 'HTML e script': portfolio.html + 66, 'C#': 0,
};
for (const app of apps) {
  if (app.id === 'gherraflix-video-plus' || !app.codeStats) continue;
  const lines = Number(app.codeStats.lines.replaceAll('.', ''));
  let used = 0;
  app.codeStats.languages.forEach(({ name, pct }, index, list) => {
    const key = Object.keys(counts).find(k => k.startsWith(name.split(' ')[0])) || 'HTML e script';
    const n = index === list.length - 1 ? lines - used : Math.round(lines * pct / 100);
    counts[key] += n;
    used += n;
  });
}
const colors = ['#b79aff', '#ffd17c', '#72cfff', '#66dab9', '#ff958b', '#94f3cc'];
const languages = Object.entries(counts).map(([name, n], i) => ({
  name, lines: format(n), pct: +(100 * n / total).toFixed(1), color: colors[i],
})).sort((a,b) => b.pct - a.pct);

export const siteStats = {
  eyebrow: 'Le app e il portfolio', title: 'Dietro le quinte',
  kpis: [
    { id: 'apps', value: apps.length, label: 'App in portfolio', sublabel: 'Con scheda dedicata' },
    { id: 'loc', value: total, label: 'Righe di codice', sublabel: 'App e portfolio' },
    { id: 'files', value: files, label: 'File sorgente', sublabel: 'Esclusi test e risorse' },
    { id: 'ai', value: new Set(apps.flatMap(p => p.aiTools)).size, label: 'Assistenti IA', sublabel: 'Usati nello sviluppo' },
  ],
  total: format(total), languages, projectsBreakdown,
};
