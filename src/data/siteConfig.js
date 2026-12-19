// Personalizza qui i testi principali del tuo sito e i contatti pubblici.
export const siteConfig = {
  brand: 'Gherra Portfolio',
  ownerName: 'Gherra',
  eyebrow: 'Gherra · Progetti & Vibe Coding',
  headline: 'Le mie idee, trasformate in prodotti con il vibe coding.',
  subtitle:
    'App, strumenti e prototipi progettati a partire da problemi reali: la mia visione creativa, costruita insieme a Claude, ChatGPT e Gemini.',
  contacts: {
    email: '',
    github: 'https://github.com/Gherrapowa',
    linkedin: 'https://www.linkedin.com/in/francesco-guerriero-022a8716b',
  },
  footerNote: 'Idee e prodotti realizzati con approccio vibe coding.',
};

// Palette e metadati sobri per ciascun modello AI.
export const aiToolsMeta = {
  claude: {
    id: 'claude',
    label: 'Claude',
    dotColor: '#D97757',
    bgColor: '#FDF3EE',
    textColor: '#9A472B',
    borderColor: '#F3D9CC',
    description: 'Architettura, interfacce curate, sintesi e rifinitura del codice.',
  },
  chatgpt: {
    id: 'chatgpt',
    label: 'ChatGPT',
    dotColor: '#10A37F',
    bgColor: '#EDF8F4',
    textColor: '#0D6E56',
    borderColor: '#CAE9DC',
    description: 'Brainstorming di flussi, automazione dei prompt e scrittura contenuti.',
  },
  gemini: {
    id: 'gemini',
    label: 'Gemini',
    dotColor: '#3B82F6',
    bgColor: '#EFF5FF',
    textColor: '#1D4ED8',
    borderColor: '#CFE0FC',
    description: 'Ricerca visiva, prototipazione rapida e verifiche multimodali.',
  },
  other: {
    id: 'other',
    label: 'Altre AI',
    dotColor: '#7C5CFF',
    bgColor: '#F4F1FF',
    textColor: '#5638C7',
    borderColor: '#DDD5FC',
    description: 'Modelli locali e strumenti specializzati per immagini, audio e visione.',
  },
};
