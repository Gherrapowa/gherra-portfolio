import SendToPc from '../components/SendToPc.jsx';
import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Lock,
  Maximize2,
  Power,
  QrCode,
  ScanEye,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const FEATURES = [
  {
    icon: Smartphone,
    title: 'Diretta dal telefono',
    text: 'Guarda la webcam in tempo reale, anche a schermo intero. Con "Risparmio dati" funziona bene col 4G.',
  },
  {
    icon: Camera,
    title: 'Foto e video',
    text: 'Scatti e registrazioni con un tocco. Tutto resta salvato sul tuo PC, in una galleria ordinata per giorno.',
  },
  {
    icon: ScanEye,
    title: 'Riconosce persone e animali',
    text: "Un'intelligenza artificiale che gira sul tuo PC riconosce persone, cani, gatti, uccelli e veicoli.",
  },
  {
    icon: Bell,
    title: 'Avvisi su Telegram',
    text: "Quando vede qualcuno ti manda subito una foto e una clip di 12 secondi, compresi i secondi prima dell'evento.",
  },
  {
    icon: QrCode,
    title: 'Solo i tuoi dispositivi',
    text: 'Colleghi telefono e PC con un QR code. Chiunque altro vede solo la richiesta di un codice.',
  },
  {
    icon: Power,
    title: 'Si avvia da solo',
    text: 'Parte all’accensione del PC e riprende la sorveglianza dopo un riavvio. Puoi metterlo in pausa con un doppio clic.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Installa sul PC',
    text: 'Scarica, estrai e fai doppio clic su configura.bat: installa tutto da solo.',
  },
  {
    num: '02',
    title: 'Collega il telefono',
    text: "Installa l'app gratuita Tailscale con lo stesso account, poi inquadra il QR code che compare sul PC.",
  },
  {
    num: '03',
    title: 'Usala ovunque',
    text: "Tocca l'icona sulla schermata Home: vedi la webcam da qualsiasi rete, Wi-Fi o 4G.",
  },
];

const TELEGRAM_COMMANDS = [
  { cmd: '/foto', desc: 'scatta una foto istantanea dalla webcam del PC' },
  { cmd: '/video', desc: 'registra una breve clip di 10 secondi' },
  { cmd: '/sorveglia', desc: 'attiva il controllo automatico con rilevamento IA' },
  { cmd: '/stop', desc: 'disattiva temporaneamente la sorveglianza' },
  { cmd: '/stato', desc: "mostra com'è la situazione sul PC" },
];

const SECURITY_POINTS = [
  {
    icon: ShieldCheck,
    title: 'I video restano a casa tua.',
    text: 'Foto, registrazioni e analisi avvengono sul tuo PC. Nessun cloud, nessun server esterno.',
  },
  {
    icon: Lock,
    title: 'Connessione privata e cifrata.',
    text: 'Il telefono raggiunge il PC tramite Tailscale: il PC non è visibile su internet e non devi aprire porte sul router.',
  },
  {
    icon: QrCode,
    title: 'Accesso solo su invito.',
    text: 'Ogni dispositivo si collega con un codice monouso che scade in 10 minuti e riceve una chiave segreta unica. Lo scolleghi quando vuoi.',
  },
  {
    icon: Activity,
    title: 'Sai sempre chi guarda.',
    text: 'Il registro attività mostra chi accende la webcam, chi scatta foto e chi prova ad entrare senza permesso.',
  },
];

const SCREENSHOTS = [
  {
    src: '/projects/webcam-remota/01-pc-live.jpg',
    label: '01',
    caption: '01 — Il pannello sul PC: diretta, regolazioni e rilevamento IA.',
    alt: 'Pannello principale di Webcam Remota sul PC con anteprima live, regolazioni e rilevamento IA.',
    portrait: false,
  },
  {
    src: '/projects/webcam-remota/02-pc-dispositivi.jpg',
    label: '02',
    caption: '02 — Gestione dei dispositivi collegati.',
    alt: 'Schermata di gestione dei dispositivi collegati su Webcam Remota con stato online.',
    portrait: false,
  },
  {
    src: '/projects/webcam-remota/03-pc-attivita.jpg',
    label: '03',
    caption: '03 — Registro attività con gli eventi della sorveglianza.',
    alt: 'Registro attività con webcam accesa, foto scattata, accesso bloccato ed evento gatto rilevato.',
    portrait: false,
  },
  {
    src: '/projects/webcam-remota/04-telefono-live.jpg',
    label: '04',
    caption: "04 — L'app sul telefono.",
    alt: "Vista mobile dell'app Webcam Remota con comandi rapidi e regolazioni.",
    portrait: true,
  },
  {
    src: '/projects/webcam-remota/05-telefono-collegamento.jpg',
    label: '05',
    caption: '05 — Collegare un nuovo telefono con un codice.',
    alt: 'Schermata di accoppiamento di un nuovo telefono tramite codice monouso.',
    portrait: true,
  },
];

const REQUIREMENTS = [
  'PC con Windows 10 o 11 e una webcam (integrata o USB).',
  'Python 3 installato (gratuito, da python.org).',
  "Telefono Android o iPhone con l'app gratuita Tailscale.",
  'Facoltativo: Telegram per ricevere gli avvisi.',
  'Il PC deve restare acceso per essere raggiungibile.',
];

const FAQS = [
  {
    q: 'È gratis?',
    a: "Sì. Il programma è gratuito; anche Tailscale e Telegram sono gratuiti per l'uso personale.",
  },
  {
    q: 'Serve comprare una telecamera?',
    a: 'No, usa la webcam che hai già sul PC.',
  },
  {
    q: 'Qualcuno può vedere la mia webcam?',
    a: 'Solo i dispositivi che colleghi tu dal PC. Gli altri vedono solo la richiesta di un codice. La webcam resta spenta finché non la accendi.',
  },
  {
    q: 'Funziona col 4G?',
    a: 'Sì, grazie a Tailscale funziona da qualsiasi rete, finché il PC è acceso e connesso.',
  },
  {
    q: 'Dove finiscono foto e video?',
    a: 'Solo sul tuo PC, nella cartella del programma. Ti arrivano su Telegram solo gli avvisi, se attivi questa funzione.',
  },
  {
    q: 'Come riconosce persone e animali?',
    a: 'Usa YOLOX, un modello di intelligenza artificiale open source che gira direttamente sul PC.',
  },
  {
    q: 'Posso metterlo in pausa o disinstallarlo?',
    a: 'Sì: pausa.bat lo ferma senza perdere niente, riprendi.bat lo riattiva, disinstalla.bat toglie tutto.',
  },
];

export default function WebcamRemotaPage({ project, allProjects, onNavigate }) {
  useEffect(() => {
    if (window.location.hash === '#wr-scarica') {
      document.getElementById('wr-scarica')?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  const [selectedCmd, setSelectedCmd] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxSlide, setLightboxSlide] = useState(null);

  const currentIdx = allProjects.findIndex((item) => item.id === project.id);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  void prevProject;

  useEffect(() => {
    if (lightboxSlide === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxSlide(null);
      if (event.key === 'ArrowLeft') {
        setLightboxSlide((prev) =>
          prev === null ? null : (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
        );
      }
      if (event.key === 'ArrowRight') {
        setLightboxSlide((prev) =>
          prev === null ? null : (prev + 1) % SCREENSHOTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSlide]);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: id === 'wr-scarica' ? 'instant' : 'auto', block: 'start' });
    }
  };

  const currentShot = SCREENSHOTS[activeSlide];
  const activeCommand = TELEGRAM_COMMANDS[selectedCmd];

  return (
    <div className="wr-page">
      {/* Sub-navigation bar matching Webcam Remota */}
      <div className="wr-subbar">
        <div className="container wr-subbar-inner">
          <div className="wr-subbar-left">
            <a
              href="/"
              className="wr-back-link"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Portfolio</span>
            </a>

            <span className="wr-subbar-sep" aria-hidden="true" />

            <a
              href="#wr-top"
              className="wr-brand"
              onClick={(event) => scrollToSection(event, 'wr-top')}
            >
              <img
                src="/projects/webcam-remota/icon.svg"
                alt=""
                width="26"
                height="26"
              />
              <span>Webcam Remota</span>
            </a>
          </div>

          <nav className="wr-subnav" aria-label="Sezioni di Webcam Remota">
            <a href="#wr-funzioni" onClick={(e) => scrollToSection(e, 'wr-funzioni')}>
              Funzioni
            </a>
            <a
              href="#wr-come-funziona"
              onClick={(e) => scrollToSection(e, 'wr-come-funziona')}
            >
              Come funziona
            </a>
            <a href="#wr-sicurezza" onClick={(e) => scrollToSection(e, 'wr-sicurezza')}>
              Sicurezza
            </a>
            <a href="#wr-domande" onClick={(e) => scrollToSection(e, 'wr-domande')}>
              Domande
            </a>
          </nav>

        </div>
      </div>

      {/* 1. Hero with subtle blue radial glow + laptop & overlapping phone */}
      <section id="wr-top" className="wr-hero">
        <div className="wr-hero-glow" aria-hidden="true" />
        <div className="container wr-hero-grid">
          <div className="wr-hero-copy">
            <div className="wr-status-row" aria-hidden="true">
              <span className="wr-status-pill wr-status-live">
                <span className="wr-dot-green" />
                In diretta
              </span>
              <span className="wr-status-pill wr-status-rec">
                <span className="wr-dot-red" />
                REC
              </span>
              <span className="wr-claude-tag">Creato con Claude</span>
            </div>

            <h1 className="wr-hero-title">
              La tua webcam, sul tuo telefono. Ovunque tu sia.
            </h1>

            <p className="wr-hero-subtitle">
              Webcam Remota trasforma il PC in una telecamera di sorveglianza privata:
              guardi in diretta, scatti foto, registri video e ricevi un avviso su
              Telegram quando passa qualcuno. Gratis, senza abbonamenti, e i video
              restano a casa tua.
            </p>

            <div className="wr-hero-ctas">
              <a
                href="#wr-scarica"
                className="wr-btn-primary"
                onClick={(e) => scrollToSection(e, 'wr-scarica')}
              >
                <Download size={17} aria-hidden="true" />
                <span>Scarica per Windows</span>
              </a>
              <a
                href="#wr-come-funziona"
                className="wr-btn-secondary"
                onClick={(e) => scrollToSection(e, 'wr-come-funziona')}
              >
                <span>Come funziona</span>
              </a>
            </div>

            <p className="wr-hero-meta">
              Windows 10/11 · Gratis · Funziona anche col 4G
            </p>
          </div>

          <div className="wr-device-stage">
            <div className="wr-laptop-frame">
              <div className="wr-laptop-bar" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <button
                type="button"
                className="wr-img-btn"
                onClick={() => setLightboxSlide(0)}
                aria-label="Ingrandisci lo screenshot del pannello sul PC"
              >
                <img
                  src="/projects/webcam-remota/01-pc-live.jpg"
                  alt="Il pannello di Webcam Remota sul PC: diretta, regolazioni e rilevamento IA."
                />
              </button>
            </div>

            <div className="wr-phone-overlap">
              <div className="wr-phone-notch" aria-hidden="true" />
              <button
                type="button"
                className="wr-img-btn"
                onClick={() => setLightboxSlide(3)}
                aria-label="Ingrandisci lo screenshot dell'app sul telefono"
              >
                <img
                  src="/projects/webcam-remota/04-telefono-live.jpg"
                  alt="L'app Webcam Remota sul telefono con anteprima live e comandi rapidi."
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Funzioni (6 cards) */}
      <section id="wr-funzioni" className="wr-section wr-section-alt">
        <div className="container">
          <Reveal>
            <div className="wr-section-head">
              <span className="wr-kicker">Funzioni</span>
              <h2>Tutto quello che ti serve, senza complicazioni.</h2>
            </div>
          </Reveal>

          <div className="wr-features-grid">
            {FEATURES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 70}>
                  <article className="wr-card wr-feature-card">
                    <span className="wr-icon-box" aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Come funziona (3 steps + phone frame) */}
      <section id="wr-come-funziona" className="wr-section">
        <div className="container">
          <Reveal>
            <div className="wr-section-head">
              <span className="wr-kicker">Come funziona</span>
              <h2>Tre passaggi e sei già collegato.</h2>
            </div>
          </Reveal>

          <div className="wr-how-grid">
            <div className="wr-steps-col">
              {STEPS.map((step, idx) => (
                <Reveal key={step.num} delay={idx * 80}>
                  <article className="wr-card wr-step-card">
                    <span className="wr-step-num">{step.num}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="wr-how-phone-wrap">
              <div className="wr-phone-frame wr-phone-standalone">
                <div className="wr-phone-notch" aria-hidden="true" />
                <button
                  type="button"
                  className="wr-img-btn"
                  onClick={() => setLightboxSlide(4)}
                  aria-label="Ingrandisci lo screenshot del collegamento del telefono"
                >
                  <img
                    src="/projects/webcam-remota/05-telefono-collegamento.jpg"
                    alt="Schermata per collegare un nuovo telefono tramite codice monouso."
                    loading="lazy"
                  />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Sorveglianza intelligente */}
      <section id="wr-sorveglianza" className="wr-section wr-section-alt">
        <div className="container wr-split-section">
          <Reveal>
            <div className="wr-split-copy">
              <span className="wr-kicker wr-kicker-amber">
                Sorveglianza intelligente
              </span>
              <h2>Ti avvisa solo quando serve.</h2>
              <p>
                Premi &ldquo;Sorveglia&rdquo; e Webcam Remota controlla l&apos;immagine
                due o tre volte al secondo. Se vede una persona o un animale per più di
                un istante, ti manda una foto con il riquadro e una breve clip su
                Telegram. Scegli tu cosa riconoscere, la sensibilità e ogni quanto
                ricevere gli avvisi.
              </p>

              <div className="wr-commands-box">
                <span className="wr-commands-title">Comandi da Telegram</span>
                <div
                  className="wr-cmd-chips"
                  role="tablist"
                  aria-label="Comandi informativi di Telegram"
                >
                  {TELEGRAM_COMMANDS.map((item, idx) => (
                    <button
                      key={item.cmd}
                      type="button"
                      role="tab"
                      aria-selected={selectedCmd === idx}
                      className={`wr-cmd-chip ${selectedCmd === idx ? 'active' : ''}`}
                      onClick={() => setSelectedCmd(idx)}
                    >
                      {item.cmd}
                    </button>
                  ))}
                </div>
                <p className="wr-cmd-desc">
                  <strong>{activeCommand.cmd}</strong> — {activeCommand.desc}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <button
              type="button"
              className="wr-shot-card"
              onClick={() => setLightboxSlide(2)}
              aria-label="Ingrandisci il registro attività della sorveglianza"
            >
              <img
                src="/projects/webcam-remota/03-pc-attivita.jpg"
                alt="Registro attività con gli eventi della sorveglianza."
                loading="lazy"
              />
              <span className="wr-shot-zoom" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </button>
          </Reveal>
        </div>
      </section>

      {/* 5. Sicurezza e privacy */}
      <section id="wr-sicurezza" className="wr-section">
        <div className="container">
          <Reveal>
            <div className="wr-section-head">
              <span className="wr-kicker wr-kicker-green">Sicurezza e privacy</span>
              <h2>Pensata per restare privata fin dal primo giorno.</h2>
            </div>
          </Reveal>

          <div className="wr-split-section wr-split-reverse">
            <Reveal delay={80}>
              <button
                type="button"
                className="wr-shot-card"
                onClick={() => setLightboxSlide(1)}
                aria-label="Ingrandisci la gestione dei dispositivi collegati"
              >
                <img
                  src="/projects/webcam-remota/02-pc-dispositivi.jpg"
                  alt="Gestione dei dispositivi collegati in Webcam Remota."
                  loading="lazy"
                />
                <span className="wr-shot-zoom" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>
            </Reveal>

            <div className="wr-security-list">
              {SECURITY_POINTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 65}>
                    <article className="wr-security-item">
                      <span className="wr-icon-box wr-icon-green" aria-hidden="true">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Galleria dei 5 screenshot */}
      <section id="wr-galleria" className="wr-section wr-section-alt">
        <div className="container">
          <Reveal>
            <div className="wr-section-head">
              <span className="wr-kicker">Galleria</span>
              <h2>Uno sguardo dentro il programma.</h2>
              <p>Gli screenshot usano dati dimostrativi (nomi e indirizzi inventati).</p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="wr-gallery-card">
              <div className="wr-gallery-stage">
                <button
                  type="button"
                  className="wr-gallery-nav wr-gallery-prev"
                  onClick={() =>
                    setActiveSlide(
                      (prev) => (prev - 1 + SCREENSHOTS.length) % SCREENSHOTS.length
                    )
                  }
                  aria-label="Screenshot precedente"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  className="wr-gallery-img-btn"
                  onClick={() => setLightboxSlide(activeSlide)}
                  aria-label="Apri screenshot a schermo intero"
                >
                  <img
                    src={currentShot.src}
                    alt={currentShot.alt}
                    className={currentShot.portrait ? 'is-portrait' : 'is-landscape'}
                    loading="lazy"
                  />
                </button>

                <button
                  type="button"
                  className="wr-gallery-nav wr-gallery-next"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % SCREENSHOTS.length)
                  }
                  aria-label="Screenshot successivo"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="wr-gallery-caption-bar">
                <p>{currentShot.caption}</p>
                <div className="wr-gallery-thumbs" role="group" aria-label="Anteprime">
                  {SCREENSHOTS.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      className={`wr-thumb ${idx === activeSlide ? 'active' : ''}`}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Mostra screenshot ${shot.label}`}
                      aria-pressed={idx === activeSlide}
                    >
                      <img src={shot.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Requisiti */}
      <section id="wr-requisiti" className="wr-section">
        <div className="container">
          <Reveal>
            <div className="wr-req-card">
              <div>
                <span className="wr-kicker">Requisiti</span>
                <h2>Cosa serve per iniziare.</h2>
              </div>
              <ul className="wr-req-list">
                {REQUIREMENTS.map((req) => (
                  <li key={req}>
                    <span className="wr-req-check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Scarica */}
      <section id="wr-scarica" className="wr-section wr-section-alt">
        <div className="container">
          <Reveal>
            <div className="wr-download-card">
              <div className="wr-download-logo">
                <img
                  src="/projects/webcam-remota/icon.svg"
                  alt="Logo Webcam Remota"
                  width="54"
                  height="54"
                />
              </div>
              <h2>Pronto in 5 minuti.</h2>
              <p className="wr-download-sub">
                Scarica il pacchetto gratuito per Windows senza registrarti e senza
                lasciare dati personali.
              </p>

              <SendToPc />
              <a
                href="https://github.com/Gherrapowa/gherra-portfolio/releases/latest/download/webcam-remota.zip"
                rel="noopener noreferrer"
                className="wr-btn-primary wr-btn-large"
              >
                <Download size={19} aria-hidden="true" />
                <span>Scarica per Windows (.zip)</span>
              </a>

              <p className="wr-download-hint">
                Dopo il download: estrai la cartella, fai doppio clic su{' '}
                <strong>configura.bat</strong> e segui le istruzioni. La guida completa
                è nel file <strong>LEGGIMI.md</strong>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Domande frequenti (accordion) */}
      <section id="wr-domande" className="wr-section">
        <div className="container wr-faq-container">
          <Reveal>
            <div className="wr-section-head">
              <span className="wr-kicker">Domande frequenti</span>
              <h2>Tutto chiaro prima di scaricare.</h2>
            </div>
          </Reveal>

          <div className="wr-faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`wr-faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="wr-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="wr-faq-chevron" aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div className="wr-faq-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Project Footer + Portfolio Pager */}
      <section className="wr-project-footer">
        <div className="container">
          <div className="wr-credits-card">
            <div className="wr-credits-brand">
              <img
                src="/projects/webcam-remota/icon.svg"
                alt=""
                width="28"
                height="28"
              />
              <strong>Webcam Remota</strong>
            </div>
            <p>Progetto personale. Usa YOLOX (Apache 2.0), OpenCV e Flask.</p>
            <p className="wr-credits-small">
              Tailscale e Telegram sono marchi dei rispettivi proprietari. Usa la webcam
              nel rispetto della privacy delle persone riprese.
            </p>
          </div>

          <div className="wr-pager">
            <a
              href="/"
              className="wr-pager-back"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('/');
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Torna alla galleria</span>
            </a>

            {allProjects.length > 1 && (
              <a
                href={`/progetti/${nextProject.id}`}
                className="wr-pager-next"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/progetti/${nextProject.id}`);
                }}
              >
                <div>
                  <span className="wr-pager-label">Progetto successivo</span>
                  <strong>{nextProject.title}</strong>
                </div>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Mobile sticky bottom dock */}
      <nav className="mobile-project-dock wr-mobile-dock" aria-label="Azioni rapide">
        <a
          href="/#galleria"
          className="dock-nav-btn"
          aria-label="Torna alla galleria"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/', { hash: 'galleria' });
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </a>

        <a
          href="#wr-scarica"
          className="dock-primary-btn"
          onClick={(e) => scrollToSection(e, 'wr-scarica')}
        >
          <Download size={16} aria-hidden="true" />
          <span>Installa sul PC</span>
        </a>

        {allProjects.length > 1 && (
          <a
            href={`/progetti/${nextProject.id}`}
            className="dock-nav-btn"
            aria-label={`Progetto successivo: ${nextProject.title}`}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(`/progetti/${nextProject.id}`);
            }}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        )}
      </nav>

      {/* Fullscreen Lightbox */}
      {lightboxSlide !== null && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot ingrandito"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxSlide(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxSlide(null)}
            aria-label="Chiudi immagine"
          >
            <X size={20} />
          </button>
          <img
            src={SCREENSHOTS[lightboxSlide].src}
            alt={SCREENSHOTS[lightboxSlide].alt}
          />
          <p>{SCREENSHOTS[lightboxSlide].caption}</p>
        </div>
      )}
    </div>
  );
}
