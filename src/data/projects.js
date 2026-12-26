// Progetti reali pubblicati in Gherra Portfolio.
// Per aggiungere un nuovo progetto:
// 1. Salva logo e screenshot (formato consigliato 16:10) in `public/projects/<id>/`
// 2. Aggiungi una nuova voce in questo array con `isExample: false`
// 3. Esegui `npm run build` o fai push su GitHub (Vercel aggiornerà il sito).

export const projects = [
  {
    id: 'gherraflix-video-plus',
    codeStats: {
      lines: '1.885', files: 8, primaryLang: 'Python',
      languages: [
        { name: 'Python', pct: 51, color: '#55dfbd' },
        { name: 'JavaScript', pct: 29, color: '#ffcb75' },
        { name: 'CSS', pct: 17, color: '#69ceff' },
        { name: 'HTML & Batch', pct: 3, color: '#ff9289' },
      ],
    },
    title: 'Gherraflix video+',
    preview: {
      tags: ['Windows', 'IA locale'],
      summary: 'Inizia un video sul PC e continua dal telefono, con sottotitoli tradotti in locale.',
    },
    year: '2026',
    category: 'Desktop & IA Locale',
    aiTools: ['chatgpt'],
    tagline: 'La tua videoteca sul PC, a portata di telefono.',
    description: 'Gherraflix video+ raccoglie i video delle cartelle che scegli in un unico catalogo. Aprilo dal browser del telefono sulla stessa rete Wi-Fi e riprendi la visione dal punto in cui ti eri fermato.',
    coverImage: '/projects/luma/cover.svg',
    coverAlt: 'Gherraflix video+, videoteca locale per Windows e smartphone',
    theme: {
      accent: '#c6acff', accentSoft: '#2d2248', tintBg: '#19142b', borderTint: '#514076',
    },
    challenge: 'Per guardare sul telefono un video salvato sul PC spesso bisogna copiarlo, recuperare i sottotitoli e cercare a mano il minuto in cui ci si era fermati.',
    solution: 'Il PC ospita il catalogo e prepara i video per il browser. Una volta abbinato il telefono, puoi scegliere un titolo e avviare la riproduzione senza trasferire prima il file.',
    aiRole: 'Gherraflix video+ usa Whisper per trascrivere il parlato e un modello linguistico locale per tradurre i sottotitoli. Il lavoro viene eseguito sul PC, anche quando guardi il video dal telefono.',
    highlights: [
      'Scegli le cartelle da includere e cerca i titoli nel catalogo.',
      'Abbina il telefono sulla rete di casa e riprendi la visione.',
      'Carica sottotitoli esistenti o generali a partire dai dialoghi.',
    ],
    isExample: false,
  },
  {
    id: 'webcam-remota',
    preview: {
      tags: ['Windows', 'Gratis'],
      summary: 'Guarda la webcam del PC dal telefono e ricevi avvisi su Telegram.',
      phone: '/projects/webcam-remota/04-telefono-live.jpg',
    },
    title: 'Webcam Remota',
    tagline:
      'Controlla la webcam del tuo PC Windows dal telefono, anche col 4G, con riconoscimento IA e avvisi su Telegram.',
    year: '2026',
    category: 'Desktop & IA Locale',
    aiTools: ['claude'],
    coverImage: '/projects/webcam-remota/01-pc-live.jpg',
    coverAlt:
      'Il pannello di Webcam Remota sul PC: diretta, regolazioni e rilevamento IA.',
    gallery: [
      {
        src: '/projects/webcam-remota/01-pc-live.jpg',
        caption: '01 — Il pannello sul PC: diretta, regolazioni e rilevamento IA.',
      },
      {
        src: '/projects/webcam-remota/02-pc-dispositivi.jpg',
        caption: '02 — Gestione dei dispositivi collegati.',
      },
      {
        src: '/projects/webcam-remota/03-pc-attivita.jpg',
        caption: '03 — Registro attività con gli eventi della sorveglianza.',
      },
      {
        src: '/projects/webcam-remota/04-telefono-live.jpg',
        caption: '04 — L’app sul telefono.',
      },
      {
        src: '/projects/webcam-remota/05-telefono-collegamento.jpg',
        caption: '05 — Collegare un nuovo telefono con un codice.',
      },
    ],
    theme: {
      accent: '#9abaff',
      accentSoft: '#202b48',
      tintBg: '#121b30',
      borderTint: '#34476c',
    },
    customPage: 'webcam-remota',
    description:
      'Webcam Remota trasforma il PC in una telecamera di sorveglianza privata: guardi in diretta, scatti foto, registri video e ricevi un avviso su Telegram quando passa qualcuno. Gratis, senza abbonamenti, e i video restano a casa tua.',
    aiRole:
      'Creato con Claude: interfaccia scura desktop e mobile, rilevamento locale con YOLOX e gestione sicura dei dispositivi collegati.',
    highlights: [
      'Diretta dal telefono in Wi-Fi o 4G con modalità Risparmio dati',
      'Riconoscimento IA locale di persone, animali e veicoli con avvisi su Telegram',
      'Video e foto restano sul tuo PC, accesso solo tramite codice monouso',
    ],
    demoUrl: '',
    repoUrl: 'https://github.com/Gherrapowa/gherra-portfolio/releases/latest',
    isExample: false,
    badgeLabel: 'Progetto reale',
    codeStats: {
      lines: '2.893',
      files: 13,
      primaryLang: 'Python',
      languages: [
        { name: 'Python', pct: 51, color: '#10A37F' },
        { name: 'JavaScript', pct: 25, color: '#D97706' },
        { name: 'CSS', pct: 14, color: '#6fdcff' },
        { name: 'HTML & Batch', pct: 10, color: '#D97757' },
      ],
    },
  },
  {
    id: 'pc-ghe-builder',
    preview: {
      tags: ['Web app', 'PWA'],
      summary: 'Configura il tuo PC da gaming, verifica la compatibilità e stima gli FPS.',
      desktop: '/projects/pc-ghe-builder/desktop.webp',
      phone: '/projects/pc-ghe-builder/mobile.webp',
    },
    title: 'PC Ghe Builder',
    tagline:
      'Configuratore PC OLED mobile-first con verifica di compatibilità, stima FPS, prezzi live e funzionamento offline (PWA).',
    year: '2026',
    category: 'Web App & PWA',
    aiTools: ['gemini', 'claude'],
    coverImage: '/projects/pc-ghe-builder/desktop-builder.png',
    coverAlt:
      'Dashboard desktop di PC Ghe Builder con configuratore componenti, stima FPS, consumi e prezzi.',
    gallery: [
      {
        src: '/projects/pc-ghe-builder/desktop-builder.png',
        caption: '01 — Dashboard desktop con stima FPS, consumi e compatibilità in tempo reale.',
      },
      {
        src: '/projects/pc-ghe-builder/mobile-builder.png',
        caption: '02 — Configuratore OLED mobile-first con controlli budget e compatibilità.',
      },
    ],
    theme: {
      accent: '#6fdcff',
      accentSoft: '#122f40',
      tintBg: '#0e202e',
      borderTint: '#275067',
    },
    layoutVariant: 'studio',
    metrics: [
      { label: 'Righe di codice', value: '6.794' },
      { label: 'Parti hardware', value: '366' },
      { label: 'Modalità', value: 'PWA Offline' },
    ],
    codeStats: {
      lines: '6.794',
      files: 33,
      primaryLang: 'TypeScript',
      languages: [
        { name: 'TypeScript / TSX', pct: 96, color: '#3178C6' },
        { name: 'HTML', pct: 3, color: '#D97757' },
        { name: 'CSS', pct: 1, color: '#6fdcff' },
      ],
    },
    description:
      'Una Progressive Web App mobile-first dal look scuro OLED pensata per progettare, aggiornare e ottimizzare il tuo PC da gaming evitando errori di incompatibilità, con stima FPS (1080p, 1440p, 4K), modalità upgrade e prezzi aggiornati.',
    challenge:
      'Scegliere componenti PC compatibili su smartphone è spesso scomodo tra tabelle dense, consumi incerti e prezzi che cambiano continuamente.',
    solution:
      'PC Ghe Builder offre un’interfaccia chiara e installabile anche offline: verifica automaticamente socket, chipset, RAM e alimentatore, stima gli FPS e permette di confrontare un upgrade con la propria configurazione attuale.',
    aiRole:
      'Sviluppato in approccio Multi-AI: Gemini per il prototipo iniziale e la pipeline di aggiornamento prezzi; Claude per l’architettura PWA, la rifinitura dell’interfaccia e i controlli di sicurezza.',
    processSteps: [
      {
        step: '01',
        title: 'Catalogo & compatibilità',
        ai: 'Gemini',
        detail: 'Strutturazione delle 8 categorie hardware e delle regole automatiche per socket, consumi e ingombri.',
      },
      {
        step: '02',
        title: 'Interfaccia OLED & FPS',
        ai: 'Claude',
        detail: 'Progettazione del configuratore mobile-first, del pannello stima FPS e della modalità Upgrade.',
      },
      {
        step: '03',
        title: 'PWA & prezzi live',
        ai: 'Multi-AI',
        detail: 'Service worker offline con aggiornamento prezzi locale controllato e privacy by default.',
      },
    ],
    highlights: [
      'Controllo istantaneo di compatibilità e consumi su 8 categorie hardware',
      'Stima FPS in 1080p, 1440p e 4K più modalità Upgrade dedicata',
      'Installabile come app (PWA) con supporto offline e privacy locale (nessun account)',
    ],
    demoUrl: '/pc-builder/',
    repoUrl: '',
    isExample: false,
    badgeLabel: 'Progetto reale',
  },
];

// Pagina autonoma con metadati dedicati, fuori dal carosello dei progetti.
export const galleryProjects = [...projects, {
  id: 'uso-ai',
  title: 'Uso AI',
  path: '/uso-ai',
  theme: { accent: '#94f3cc' },
  // UsoAI.zip v1.1.0, sorgente/UsoAI.cs
  codeStats: { lines: '1.703', files: 1, primaryLang: 'C# · WinForms', languages: [{ name: 'C#', pct: 100 }] },
  year: '2026',
  category: 'Widget Windows',
  aiTools: ['chatgpt', 'claude', 'antigravity'],
  tagline: 'Controlla i limiti di Claude, ChatGPT e Antigravity sul desktop di Windows.',
  preview: { tags: ['Windows', 'Widget'] },
  coverImage: '/uso-ai/icona.png',
  coverAlt: 'Icona di Uso AI',
}];
