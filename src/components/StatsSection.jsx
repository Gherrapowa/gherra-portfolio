import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { siteStats } from '../data/siteStats.js';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (value === 0 || prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(value);
      return undefined;
    }

    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started || value === 0) return undefined;

    let rafId = null;
    const duration = 700;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [started, value]);

  const formatted = new Intl.NumberFormat('it-IT').format(displayValue);

  return (
    <span ref={ref} className="stats-kpi-value">
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsSection({ onNavigate }) {
  return (
    <section
      id="statistiche"
      className="stats-section"
      aria-labelledby="stats-heading"
    >
      <div className="container">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="stats-eyebrow">{siteStats.eyebrow}</p>
              <h2 id="stats-heading">{siteStats.title}</h2>

            </div>
          </div>
        </Reveal>

        <div className="stats-kpi-grid">
          {siteStats.kpis.map((kpi, idx) => (
            <Reveal key={kpi.id} delay={idx * 60} className="stats-slot">
              <article className="stats-kpi-card">
                <AnimatedCounter value={kpi.value} suffix={kpi.suffix} />
                <strong className="stats-kpi-label">{kpi.label}</strong>
                <span className="stats-kpi-sub">{kpi.sublabel}</span>
              </article>
            </Reveal>
          ))}
        </div>

        <details className="breakdown">
          <summary>Linguaggi e dati per progetto</summary>
        <Reveal delay={120}>
          <div className="stats-lang-card">
            <div className="stats-lang-head">
              <h3>Linguaggi di programmazione</h3>
              <span>{siteStats.total} righe · ripartizione stimata</span>
            </div>

            <div
              className="stats-lang-bar"
              role="img"
              aria-label="Distribuzione percentuale dei linguaggi di programmazione"
            >
              {siteStats.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="stats-lang-segment"
                  style={{
                    width: `${lang.pct}%`,
                    backgroundColor: lang.color,
                  }}
                  title={`${lang.name}: ${lang.pct}% (${lang.lines} righe)`}
                />
              ))}
            </div>

            <div className="stats-lang-legend">
              {siteStats.languages.map((lang) => (
                <div key={lang.name} className="stats-lang-item">
                  <span
                    className="stats-lang-dot"
                    style={{ backgroundColor: lang.color }}
                    aria-hidden="true"
                  />
                  <span className="stats-lang-name">{lang.name}</span>
                  <span className="stats-lang-meta">
                    {lang.pct}% · {lang.lines}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="stats-projects-grid">
          {siteStats.projectsBreakdown.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70} className="stats-slot">
              <a
                href={item.route}
                className="stats-project-card"
                style={{ '--stat-accent': item.accent }}
                onClick={(event) => {
                  if (item.route === '/uso-ai') return;
                  event.preventDefault();
                  onNavigate(item.route);
                }}
              >
                <div className="stats-project-top">
                  <strong>{item.title}</strong>
                  <span className="stats-project-loc">{item.lines} righe</span>
                </div>
                <span className="stats-project-stack">
                  {item.files} file · {item.stack}
                </span>
                <p className="stats-project-highlight">{item.highlight}</p>
                <span className="stats-project-link">
                  {item.route === '/' ? 'Torna in cima' : 'Esplora progetto'}
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        </details>
      </div>
    </section>
  );
}
