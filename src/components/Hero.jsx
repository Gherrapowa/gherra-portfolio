import { siteConfig } from '../data/siteConfig.js';

export default function Hero({ totalProjects, uniqueModelsCount, liveDemosCount }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-inner">
          <p className="hero-eyebrow">{siteConfig.eyebrow}</p>
          <h1 className="hero-title">{siteConfig.headline}</h1>
          <p className="hero-subtitle">{siteConfig.subtitle}</p>

          <div className="hero-stats" aria-label="Riepilogo portfolio">
            <div className="hero-stat">
              <strong>{String(totalProjects).padStart(2, '0')}</strong>
              <span>
                {totalProjects === 1 ? 'progetto reale in vetrina' : 'progetti in vetrina'}
              </span>
            </div>
            <span className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              <strong>{String(uniqueModelsCount).padStart(2, '0')}</strong>
              <span>
                {uniqueModelsCount === 1
                  ? 'modello AI attivo'
                  : 'modelli AI utilizzati'}
              </span>
            </div>
            <span className="hero-stat-divider" aria-hidden="true" />
            <div className="hero-stat">
              {liveDemosCount > 0 ? (
                <>
                  <strong>{String(liveDemosCount).padStart(2, '0')}</strong>
                  <span>{liveDemosCount === 1 ? 'demo live' : 'demo collegate'}</span>
                </>
              ) : (
                <span>approccio vibe coding</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
