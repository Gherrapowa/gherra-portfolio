import { useState } from 'react';
import { Check, Copy, RotateCw } from 'lucide-react';

function FocusNotesWidget() {
  const [mode, setMode] = useState('sintesi');
  const [checked, setChecked] = useState([true, false, false]);
  const tasks = [
    'Pulire gli appunti vocali della call',
    'Validare copia landing page beta',
    'Pubblicare anteprima web condivisa',
  ];

  const toggleTask = (index) => {
    setChecked((prev) => prev.map((value, idx) => (idx === index ? !value : value)));
  };

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${mode === 'grezzi' ? 'active' : ''}`}
            onClick={() => setMode('grezzi')}
          >
            Appunti grezzi
          </button>
          <button
            type="button"
            className={`widget-tab ${mode === 'sintesi' ? 'active' : ''}`}
            onClick={() => setMode('sintesi')}
          >
            Sintesi Claude
          </button>
        </div>
        <span className="widget-badge">
          {checked.filter(Boolean).length} / {tasks.length} completate
        </span>
      </div>

      {mode === 'grezzi' ? (
        <div className="widget-surface widget-prose">
          <p>
            “Allora per il lancio beta ricordiamoci che l’onboarding ora è troppo lungo, meglio
            scendere a due passaggi. Export Markdown quasi pronto, serve anche il PDF. Aggiungere
            shortcut per la ricerca globale prima di venerdì e controllare il testo della landing.”
          </p>
        </div>
      ) : (
        <div className="widget-split">
          <div className="widget-surface">
            <span className="widget-label">Decisioni chiave</span>
            <ul className="widget-bullet-list">
              <li>Ridurre l’onboarding a due passaggi essenziali.</li>
              <li>Rilasciare esportazione Markdown e PDF insieme.</li>
              <li>Inserire scorciatoia tastiera per la ricerca globale.</li>
            </ul>
          </div>
          <div className="widget-surface">
            <span className="widget-label">Checklist interattiva</span>
            <div className="widget-checklist">
              {tasks.map((task, idx) => (
                <button
                  key={task}
                  type="button"
                  className={`widget-check-item ${checked[idx] ? 'done' : ''}`}
                  onClick={() => toggleTask(idx)}
                >
                  <span className="widget-checkbox">{checked[idx] && <Check size={12} />}</span>
                  <span>{task}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PaletteLabWidget() {
  const palettes = [
    {
      name: 'Galleria Nord',
      colors: [
        { name: 'Blu Inchiostro', hex: '#182232', ratio: '15.1:1 AAA' },
        { name: 'Cobalto Chiaro', hex: '#2563EB', ratio: '5.2:1 AA' },
        { name: 'Nebbia', hex: '#DCE8FA', ratio: 'UI Tint' },
        { name: 'Sabbia', hex: '#E8DFD3', ratio: 'Surface' },
        { name: 'Carta', hex: '#FAF9F7', ratio: 'Base' },
      ],
    },
    {
      name: 'Carta Terracotta',
      colors: [
        { name: 'Carbone', hex: '#1C1917', ratio: '16.8:1 AAA' },
        { name: 'Terracotta', hex: '#C45B38', ratio: '4.6:1 AA' },
        { name: 'Creta', hex: '#F3D9CC', ratio: 'UI Tint' },
        { name: 'Pietra', hex: '#E9E4DC', ratio: 'Surface' },
        { name: 'Avorio', hex: '#FCFBF8', ratio: 'Base' },
      ],
    },
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedHex, setCopiedHex] = useState('');

  const handleCopy = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(''), 1400);
  };

  const palette = palettes[activeIdx];

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {palettes.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              className={`widget-tab ${activeIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <span className="widget-badge">Clicca un campione per copiare</span>
      </div>

      <div className="widget-swatch-grid">
        {palette.colors.map((color) => (
          <button
            key={color.hex}
            type="button"
            className="widget-swatch"
            onClick={() => handleCopy(color.hex)}
          >
            <span
              className="widget-swatch-color"
              style={{ backgroundColor: color.hex }}
            />
            <span className="widget-swatch-info">
              <strong>{color.name}</strong>
              <small>{copiedHex === color.hex ? 'Copiato!' : `${color.hex} · ${color.ratio}`}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function PromptDeckWidget() {
  const [tone, setTone] = useState('essenziale');
  const [format, setFormat] = useState('elenco puntato');
  const [copied, setCopied] = useState(false);

  const promptText = `Agisci come editor digitale. Riscrivi il seguente testo con un tono ${tone} e restituisci il risultato in formato ${format}, mantenendo chiarezza, concretezza e zero giri di parole.\n\n{{testo}}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(promptText).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="widget-box">
      <div className="widget-toolbar widget-toolbar-wrap">
        <div className="widget-tabs">
          {['essenziale', 'professionale', 'creativo'].map((item) => (
            <button
              key={item}
              type="button"
              className={`widget-tab ${tone === item ? 'active' : ''}`}
              onClick={() => setTone(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="widget-tabs">
          {['elenco puntato', 'tabella sintetica', 'paragrafo breve'].map((item) => (
            <button
              key={item}
              type="button"
              className={`widget-tab ${format === item ? 'active' : ''}`}
              onClick={() => setFormat(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-code-card">
        <pre>{promptText}</pre>
        <button type="button" className="widget-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copiato' : 'Copia prompt'}</span>
        </button>
      </div>
    </div>
  );
}

function VoiceBriefWidget() {
  const chapters = [
    {
      time: '00:12',
      label: 'Anteprime visive',
      transcript:
        '“Vorrei che la galleria mettesse subito al centro le anteprime visive dei lavori, con spazio bianco equilibrato.”',
      decision: 'Griglia 2 colonne con card 16:10 e zoom leggero al passaggio del mouse.',
    },
    {
      time: '01:45',
      label: 'Trasparenza AI',
      transcript:
        '“Ogni scheda deve indicare con chiarezza quale AI è stata usata e avere un accesso rapido alla demo live.”',
      decision: 'Badge modello AI su ogni scheda + pagina progetto con workflow in 3 passaggi.',
    },
    {
      time: '03:04',
      label: 'Navigazione',
      transcript:
        '“Aggiungiamo pagine dedicate per ogni progetto, animazioni morbide e scroll infinito sulla galleria.”',
      decision: 'Routing dedicato `/progetti/:id`, scroll progress e caricamento progressivo.',
    },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {chapters.map((chapter, idx) => (
            <button
              key={chapter.time}
              type="button"
              className={`widget-tab ${active === idx ? 'active' : ''}`}
              onClick={() => setActive(idx)}
            >
              {chapter.time} · {chapter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="widget-split">
        <div className="widget-surface">
          <span className="widget-label">Trascrizione · ChatGPT</span>
          <p className="widget-quote">{chapters[active].transcript}</p>
        </div>
        <div className="widget-surface widget-surface-accent">
          <span className="widget-label">Decisione nel brief · Claude</span>
          <p className="widget-quote-strong">{chapters[active].decision}</p>
        </div>
      </div>
    </div>
  );
}

function TripCanvasWidget() {
  const days = [
    {
      day: 'Giorno 1',
      area: 'Higashiyama & Gion',
      km: 5.2,
      stops: ['09:00 Botteghe di ceramica', '13:30 Pranzo soba artigianale', '17:30 Vicoli di Gion'],
    },
    {
      day: 'Giorno 2',
      area: 'Arashiyama',
      km: 6.4,
      stops: ['07:30 Foresta di bambù', '11:00 Ponte Togetsukyo', '18:30 Cena sul fiume'],
    },
    {
      day: 'Giorno 3',
      area: 'Sentiero del Filosofo',
      km: 4.1,
      stops: ['09:30 Tempio Ginkaku-ji', '14:00 Caffè specialty', '16:30 Librerie indipendenti'],
    },
    {
      day: 'Giorno 4',
      area: 'Mercato Nishiki',
      km: 2.7,
      stops: ['10:00 Degustazione tè verde', '12:30 Mercato coperto', '15:00 Rientro stazione'],
    },
  ];
  const [selected, setSelected] = useState(1);
  const current = days[selected];

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {days.map((item, idx) => (
            <button
              key={item.day}
              type="button"
              className={`widget-tab ${selected === idx ? 'active' : ''}`}
              onClick={() => setSelected(idx)}
            >
              {item.day}
            </button>
          ))}
        </div>
        <span className="widget-badge">{current.km} km a piedi</span>
      </div>

      <div className="widget-surface">
        <div className="widget-row-head">
          <strong>{current.area}</strong>
          <span>Percorso ottimizzato</span>
        </div>
        <div className="widget-progress-bg">
          <div
            className="widget-progress-fill"
            style={{ width: `${Math.round((current.km / 7) * 100)}%` }}
          />
        </div>
        <ul className="widget-bullet-list">
          {current.stops.map((stop) => (
            <li key={stop}>{stop}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function UiInspectorWidget() {
  const [radius, setRadius] = useState(20);
  const [padding, setPadding] = useState(24);

  return (
    <div className="widget-box">
      <div className="widget-split">
        <div className="widget-inspector-stage">
          <div
            className="widget-sample-card"
            style={{
              borderRadius: `${radius}px`,
              padding: `${padding}px`,
            }}
          >
            <span className="widget-label">Anteprima live</span>
            <h4>Scheda calibrata</h4>
            <p>Muovi i cursori per testare subito raggio di curvatura e spaziatura interna.</p>
          </div>
        </div>

        <div className="widget-surface widget-controls-stack">
          <label className="widget-slider-label">
            <span>
              Border radius <strong>{radius}px</strong>
            </span>
            <input
              type="range"
              min="8"
              max="30"
              value={radius}
              onChange={(event) => setRadius(Number(event.target.value))}
            />
          </label>

          <label className="widget-slider-label">
            <span>
              Padding interno <strong>{padding}px</strong>
            </span>
            <input
              type="range"
              min="14"
              max="36"
              value={padding}
              onChange={(event) => setPadding(Number(event.target.value))}
            />
          </label>

          <pre className="widget-mini-code">{`.card {\n  border-radius: ${radius}px;\n  padding: ${padding}px;\n}`}</pre>
        </div>
      </div>
    </div>
  );
}

function MailCraftWidget() {
  const drafts = {
    Diretto: {
      subject: 'Consegna sito aggiornata a giovedì',
      body: 'Ciao Marco, per integrare gli ultimi testi e immagini sposto la consegna a giovedì alle 16:00. Se vuoi allinearci prima, mandami uno slot libero per domani mattina.',
      meta: '30 parole · Chiara',
    },
    Formale: {
      subject: 'Aggiornamento sulla data di consegna del progetto',
      body: 'Gentile Marco, la informo che la consegna del sito aggiornato è prevista per giovedì alle ore 16:00, così da completare la revisione di testi e immagini. Resto disponibile per un breve confronto domani.',
      meta: '36 parole · Istituzionale',
    },
    Cordiale: {
      subject: 'Un piccolo aggiornamento sulla consegna 😊',
      body: 'Ciao Marco! Volevo avvisarti che giovedì alle 16:00 ti mando la nuova versione completa del sito con gli ultimi ritocchi ai testi e alle immagini. Ti va un caffè virtuale domani se vuoi vederla insieme?',
      meta: '37 parole · Amichevole',
    },
  };
  const [tone, setTone] = useState('Diretto');

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {Object.keys(drafts).map((item) => (
            <button
              key={item}
              type="button"
              className={`widget-tab ${tone === item ? 'active' : ''}`}
              onClick={() => setTone(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="widget-badge">{drafts[tone].meta}</span>
      </div>

      <div className="widget-surface">
        <span className="widget-label">Oggetto: {drafts[tone].subject}</span>
        <p className="widget-quote">{drafts[tone].body}</p>
      </div>
    </div>
  );
}

function SqlLensWidget() {
  const queries = [
    {
      question: 'Prodotti più richiesti',
      sql: 'SELECT product_name, SUM(units) AS ordini FROM sales_q4 GROUP BY product_name ORDER BY ordini DESC LIMIT 3;',
      rows: [
        ['Workspace Focus Pro', '1.420', '68.4%'],
        ['Kit Template Notion', '1.085', '74.2%'],
        ['Pack Prompt Editorial', '842', '61.8%'],
      ],
    },
    {
      question: 'Margine superiore al 65%',
      sql: 'SELECT product_name, units, margin_pct FROM sales_q4 WHERE margin_pct >= 65 ORDER BY margin_pct DESC;',
      rows: [
        ['Kit Template Notion', '1.085', '74.2%'],
        ['Workspace Focus Pro', '1.420', '68.4%'],
        ['Mini Guida UI Light', '510', '66.1%'],
      ],
    },
  ];
  const [idx, setIdx] = useState(0);
  const current = queries[idx];

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {queries.map((item, i) => (
            <button
              key={item.question}
              type="button"
              className={`widget-tab ${idx === i ? 'active' : ''}`}
              onClick={() => setIdx(i)}
            >
              {item.question}
            </button>
          ))}
        </div>
        <span className="widget-badge">Read-only · 18 ms</span>
      </div>

      <pre className="widget-mini-code widget-code-dark">{current.sql}</pre>
      <div className="widget-table-wrap">
        <table className="widget-table">
          <thead>
            <tr>
              <th>Prodotto</th>
              <th>Ordini</th>
              <th>Margine</th>
            </tr>
          </thead>
          <tbody>
            {current.rows.map((row) => (
              <tr key={row[0]}>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ReadingDigestWidget() {
  const levels = [
    {
      label: '30 sec',
      title: 'In una frase',
      text: 'I prodotti AI migliori tolgono rumore visivo invece di aggiungere nuove finestre di chat, lasciando all’utente il controllo diretto.',
    },
    {
      label: '2 min',
      title: 'Sintesi strutturata',
      text: 'Sostituire interfacce sovraccariche con pagine editoriali chiare migliora comprensione e velocità decisionale. Ogni automatismo dovrebbe essere verificabile con un solo sguardo e affiancato dalle fonti.',
    },
    {
      label: 'Completa',
      title: 'Approfondimento e citazione',
      text: 'La ricerca confronta 18 prodotti digitali lanciati tra 2024 e 2026: quelli che mantengono tipografia curata, ampi spazi bianchi e controlli essenziali ottengono un tempo di lettura superiore del 42%. “La chiarezza è la forma più rara di velocità quando si legge sul web.”',
    },
  ];
  const [level, setLevel] = useState(1);

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {levels.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              className={`widget-tab ${level === idx ? 'active' : ''}`}
              onClick={() => setLevel(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="widget-badge">Profondità attiva</span>
      </div>

      <div className="widget-surface">
        <span className="widget-label">{levels[level].title}</span>
        <p className="widget-quote">{levels[level].text}</p>
      </div>
    </div>
  );
}

function BrandPulseWidget() {
  const moods = {
    Editoriale: {
      headline: 'Forma Essenziale',
      bg: '#161B26',
      ink: '#FFFFFF',
      accent: '#3B82F6',
      words: ['Calmo', 'Preciso', 'Luminoso'],
    },
    Architettura: {
      headline: 'Spazio & Rigore',
      bg: '#F2EFEA',
      ink: '#1C1917',
      accent: '#78716C',
      words: ['Solido', 'Pulito', 'Lineare'],
    },
    Botanico: {
      headline: 'Ritmo Naturale',
      bg: '#ECF5F0',
      ink: '#143326',
      accent: '#10A37F',
      words: ['Fresco', 'Tattile', 'Umano'],
    },
  };
  const [active, setActive] = useState('Editoriale');
  const mood = moods[active];

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <div className="widget-tabs">
          {Object.keys(moods).map((item) => (
            <button
              key={item}
              type="button"
              className={`widget-tab ${active === item ? 'active' : ''}`}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div
        className="widget-moodboard"
        style={{ backgroundColor: mood.bg, color: mood.ink }}
      >
        <div className="widget-mood-dot" style={{ backgroundColor: mood.accent }} />
        <h4>{mood.headline}</h4>
        <div className="widget-mood-words">
          {mood.words.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudyCardsWidget() {
  const cards = [
    {
      q: 'Cos’è il progressive disclosure in un’interfaccia web?',
      a: 'Mostrare prima solo ciò che serve per orientarsi e svelare dettagli e controlli avanzati solo quando l’utente li richiede.',
    },
    {
      q: 'Perché conviene usare pagine dedicate per ogni progetto?',
      a: 'Danno respiro visivo alle anteprime, offrono link condivisibili e permettono di raccontare processo e demo senza affollare la galleria.',
    },
    {
      q: 'Quando è utile lo scroll infinito in un portfolio?',
      a: 'Quando il catalogo cresce oltre 6–8 voci: riduce i clic iniziali e mantiene la pagina leggera caricando nuovi elementi mentre si scorre.',
    },
  ];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const handleMove = (dir) => {
    setFlipped(false);
    setIndex((prev) => (prev + dir + cards.length) % cards.length);
  };

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <span className="widget-badge">
          Scheda {index + 1} / {cards.length}
        </span>
        <div className="widget-tabs">
          <button type="button" className="widget-tab" onClick={() => handleMove(-1)}>
            ← Prec
          </button>
          <button type="button" className="widget-tab" onClick={() => handleMove(1)}>
            Succ →
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`widget-flashcard ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped((prev) => !prev)}
      >
        <span className="widget-label">{flipped ? 'Risposta' : 'Domanda'}</span>
        <strong>{flipped ? cards[index].a : cards[index].q}</strong>
        <small className="widget-flip-hint">
          <RotateCw size={13} aria-hidden="true" />
          Clicca per {flipped ? 'tornare alla domanda' : 'scoprire la risposta'}
        </small>
      </button>
    </div>
  );
}

function HabitGridWidget() {
  const initial = [1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1];
  const [days, setDays] = useState(initial);

  const toggleDay = (idx) => {
    setDays((prev) => prev.map((value, i) => (i === idx ? (value ? 0 : 1) : value)));
  };

  const completed = days.filter(Boolean).length;
  const pct = Math.round((completed / days.length) * 100);

  return (
    <div className="widget-box">
      <div className="widget-toolbar">
        <span className="widget-label">Ultime 2 settimane · clicca un giorno</span>
        <span className="widget-badge">
          {completed}/{days.length} giorni · {pct}%
        </span>
      </div>

      <div className="widget-habit-row">
        {days.map((done, idx) => (
          <button
            key={idx}
            type="button"
            className={`widget-habit-cell ${done ? 'done' : ''}`}
            onClick={() => toggleDay(idx)}
            aria-label={`Giorno ${idx + 1}: ${done ? 'completato' : 'non completato'}`}
            aria-pressed={Boolean(done)}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectShowcaseWidget({ widgetType }) {
  switch (widgetType) {
    case 'focus-notes':
      return <FocusNotesWidget />;
    case 'palette-lab':
      return <PaletteLabWidget />;
    case 'prompt-deck':
      return <PromptDeckWidget />;
    case 'voice-brief':
      return <VoiceBriefWidget />;
    case 'trip-canvas':
      return <TripCanvasWidget />;
    case 'ui-inspector':
      return <UiInspectorWidget />;
    case 'mail-craft':
      return <MailCraftWidget />;
    case 'sql-lens':
      return <SqlLensWidget />;
    case 'reading-digest':
      return <ReadingDigestWidget />;
    case 'brand-pulse':
      return <BrandPulseWidget />;
    case 'study-cards':
      return <StudyCardsWidget />;
    case 'habit-grid':
      return <HabitGridWidget />;
    default:
      return null;
  }
}
