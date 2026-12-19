// Progetti reali pubblicati in Gherra Portfolio.
// Per aggiungere un nuovo progetto:
// 1. Salva logo e screenshot (formato consigliato 16:10) in `public/projects/<id>/`
// 2. Aggiungi una nuova voce in questo array con `isExample: false`
// 3. Esegui `npm run build` o fai push su GitHub (Vercel aggiornerà il sito).

export const projects = [
  {
    id: 'webcam-remota',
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
      accent: '#4F8CFF',
      accentSoft: '#EDF4FF',
      tintBg: '#F1F5FC',
      borderTint: '#C9DCFF',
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
  },
];
