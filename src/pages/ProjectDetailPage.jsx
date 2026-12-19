import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Maximize2,
  X,
} from 'lucide-react';
import { aiToolsMeta } from '../data/siteConfig.js';
import Reveal from '../components/Reveal.jsx';
import ProjectShowcaseWidget from '../components/ProjectShowcaseWidget.jsx';

export default function ProjectDetailPage({ project, allProjects, onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const slides =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.coverImage, caption: project.tagline }];

  useEffect(() => {
    setActiveSlide(0);
    setLightboxOpen(false);
  }, [project.id]);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const currentIdx = allProjects.findIndex((item) => item.id === project.id);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];

  const theme = project.theme || {
    accent: '#161614',
    accentSoft: '#f3f1ec',
    tintBg: '#f6f4f0',
    borderTint: '#e2dfd9',
  };

  const pageStyle = {
    '--project-accent': theme.accent,
    '--project-accent-soft': theme.accentSoft,
    '--project-tint': theme.tintBg,
    '--project-border-tint': theme.borderTint,
  };

  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <div
      className={`project-page layout-${project.layoutVariant || 'editorial'}`}
      style={pageStyle}
    >
      {/* Sub-navigation bar */}
      <div className="project-subbar">
        <div className="container project-subbar-inner">
          <a
            href="/"
            className="project-back-link"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/');
            }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Galleria</span>
          </a>

          <span className="project-subbar-title">
            {String(currentIdx + 1).padStart(2, '0')} · {project.title}
          </span>

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-subbar-demo"
            >
              <span>Demo</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span />
          )}
        </div>
      </div>

      {/* Custom-themed Project Hero */}
      <section className="project-hero">
        <div className="container">
          <div className="project-hero-card">
            <div className="project-hero-top">
              <div className="ai-badge-list">
                {project.aiTools.map((toolKey) => {
                  const meta = aiToolsMeta[toolKey] || aiToolsMeta.other;
                  return (
                    <span
                      key={toolKey}
                      className="ai-badge"
                      style={{
                        backgroundColor: meta.bgColor,
                        color: meta.textColor,
                        borderColor: meta.borderColor,
                      }}
                    >
                      <span
                        className="ai-badge-dot"
                        style={{ backgroundColor: meta.dotColor }}
                        aria-hidden="true"
                      />
                      {meta.label}
                    </span>
                  );
                })}
                <span className="project-meta-pill">
                  {project.category} · {project.year}
                </span>
              </div>

              {project.isExample && (
                <span className="modal-example-pill">Progetto di esempio</span>
              )}
            </div>

            <div className="project-hero-grid">
              <div>
                <h1 className="project-hero-title">{project.title}</h1>
                <p className="project-hero-tagline">{project.tagline}</p>
                <p className="project-hero-description">{project.description}</p>

                <div className="project-hero-ctas">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent"
                    >
                      <span>Apri Demo Live</span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      <Code2 size={16} aria-hidden="true" />
                      <span>Vedi Codice</span>
                    </a>
                  )}
                </div>
              </div>

              {project.metrics && project.metrics.length > 0 && (
                <div className="project-metrics-panel" aria-label="Indicatori del progetto">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="project-metric-item">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Visual Stage */}
      <section className="project-stage-section">
        <div className="container">
          <Reveal variant="scale">
            <div className="project-stage-frame">
              <div className="project-stage-img-wrap">
                <img
                  src={currentSlide.src}
                  alt={currentSlide.caption || project.coverAlt}
                />
                <button
                  type="button"
                  className="stage-zoom-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Apri immagine a schermo intero"
                >
                  <Maximize2 size={15} aria-hidden="true" />
                  <span>Ingrandisci</span>
                </button>
              </div>

              <div className="modal-gallery-bar">
                <span>{currentSlide.caption}</span>
                {slides.length > 1 && (
                  <div className="modal-thumbs" role="group" aria-label="Immagini del progetto">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.src + idx}
                        type="button"
                        className={`modal-thumb ${idx === activeSlide ? 'active' : ''}`}
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Mostra immagine ${idx + 1}`}
                        aria-pressed={idx === activeSlide}
                      >
                        <img src={slide.src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bespoke Interactive Mini-Demo */}
      {project.widgetType && (
        <section className="project-section">
          <div className="container">
            <Reveal>
              <div className="project-section-head">
                <span className="project-kicker">Demo interattiva integrata</span>
                <h2>Prova l’idea dal vivo</h2>
                <p>
                  Una simulazione leggera progettata su misura per mostrare come funziona{' '}
                  {project.title}.
                </p>
              </div>

              <ProjectShowcaseWidget widgetType={project.widgetType} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Challenge / Solution + AI Role */}
      <section className="project-section">
        <div className="container">
          <div className="project-story-grid">
            <Reveal delay={0}>
              <article className="project-story-card">
                <span className="project-kicker">01 · La sfida</span>
                <h3>Il problema di partenza</h3>
                <p>{project.challenge}</p>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="project-story-card">
                <span className="project-kicker">02 · La soluzione</span>
                <h3>Approccio e design</h3>
                <p>{project.solution}</p>
              </article>
            </Reveal>

            <Reveal delay={160}>
              <article className="project-story-card project-story-card-accent">
                <span className="project-kicker">03 · Ruolo AI</span>
                <h3>Come ho lavorato con l’AI</h3>
                <p>{project.aiRole}</p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* AI Workflow Timeline */}
      {project.processSteps && project.processSteps.length > 0 && (
        <section className="project-section">
          <div className="container">
            <Reveal>
              <div className="project-section-head">
                <span className="project-kicker">Processo</span>
                <h2>Flusso di lavoro in 3 passaggi</h2>
              </div>
            </Reveal>

            <div className="workflow-grid">
              {project.processSteps.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 90}>
                  <article className="workflow-step-card">
                    <div className="workflow-step-top">
                      <span className="workflow-step-num">{item.step}</span>
                      <span className="workflow-step-ai">{item.ai}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Codebase X-Ray */}
      {project.codeStats && (
        <section className="project-section">
          <div className="container">
            <Reveal>
              <div className="code-xray-card">
                <div className="code-xray-head">
                  <div>
                    <span className="project-kicker">Radiografia del codice</span>
                    <h2>Dati reali del repository</h2>
                  </div>
                  <div className="code-xray-pills">
                    <span>{project.codeStats.lines} righe</span>
                    <span>{project.codeStats.files} file</span>
                    <span>{project.codeStats.primaryLang}</span>
                  </div>
                </div>

                <div
                  className="stats-lang-bar"
                  role="img"
                  aria-label={`Distribuzione linguaggi di ${project.title}`}
                >
                  {project.codeStats.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="stats-lang-segment"
                      style={{
                        width: `${lang.pct}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>

                <div className="stats-lang-legend">
                  {project.codeStats.languages.map((lang) => (
                    <div key={lang.name} className="stats-lang-item">
                      <span
                        className="stats-lang-dot"
                        style={{ backgroundColor: lang.color }}
                        aria-hidden="true"
                      />
                      <span className="stats-lang-name">{lang.name}</span>
                      <span className="stats-lang-meta">{lang.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <section className="project-section">
          <div className="container">
            <Reveal>
              <div className="highlights-panel">
                <div>
                  <span className="project-kicker">Riepilogo</span>
                  <h2>Elementi principali</h2>
                </div>
                <ul className="highlights-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Next / Prev Project Banner */}
      <section className="project-next-section">
        <div className="container">
          <Reveal>
            <div className="project-pager">
              <a
                href={`/progetti/${prevProject.id}`}
                className="project-pager-prev"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/progetti/${prevProject.id}`);
                }}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <div>
                  <span>Precedente</span>
                  <strong>{prevProject.title}</strong>
                </div>
              </a>

              <a
                href={`/progetti/${nextProject.id}`}
                className="project-next-card"
                style={{
                  '--next-tint': nextProject.theme?.tintBg || '#f6f4f0',
                  '--next-border': nextProject.theme?.borderTint || '#e2dfd9',
                }}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(`/progetti/${nextProject.id}`);
                }}
              >
                <div className="project-next-copy">
                  <span className="project-kicker">Progetto successivo</span>
                  <h3>{nextProject.title}</h3>
                  <p>{nextProject.tagline}</p>
                  <span className="project-next-cta">
                    Esplora progetto <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
                <div className="project-next-thumb">
                  <img src={nextProject.coverImage} alt={nextProject.coverAlt} />
                </div>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mobile Sticky Bottom Dock */}
      <nav className="mobile-project-dock" aria-label="Azioni rapide progetto">
        <a
          href={`/progetti/${prevProject.id}`}
          className="dock-nav-btn"
          aria-label={`Progetto precedente: ${prevProject.title}`}
          onClick={(event) => {
            event.preventDefault();
            onNavigate(`/progetti/${prevProject.id}`);
          }}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </a>

        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dock-primary-btn"
          >
            <span>Apri Demo Live</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <a
            href="/"
            className="dock-primary-btn"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/');
            }}
          >
            <span>Torna alla galleria</span>
          </a>
        )}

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
      </nav>

      {/* Fullscreen Image Lightbox */}
      {lightboxOpen && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Immagine ingrandita"
          onClick={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            aria-label="Chiudi immagine"
          >
            <X size={20} />
          </button>
          <img src={currentSlide.src} alt={currentSlide.caption || project.coverAlt} />
          {currentSlide.caption && <p>{currentSlide.caption}</p>}
        </div>
      )}
    </div>
  );
}
