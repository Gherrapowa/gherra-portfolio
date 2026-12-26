import { aiToolsMeta } from '../data/siteConfig.js';

export default function ToolsStrip({ projects, onSelectTool }) {
  const toolOrder = Object.keys(aiToolsMeta).filter(key => projects.some(p => p.aiTools.includes(key)));

  const handleClick = (toolId) => {
    onSelectTool(toolId);
    const galleryEl = document.getElementById('galleria');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="ai-usate" className="tools-section" aria-labelledby="tools-heading">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2 id="tools-heading">Modelli utilizzati</h2>
            <p>Clicca su una piattaforma per filtrare subito la galleria.</p>
          </div>
        </div>

        <div className="tools-grid">
          {toolOrder.map((key) => {
            const meta = aiToolsMeta[key];
            const count = projects.filter((project) => project.aiTools.includes(key)).length;

            return (
              <button
                key={key}
                type="button"
                className="tool-card"
                disabled={count === 0}
                onClick={() => handleClick(key)}
              >
                <div className="tool-card-top">
                  <span className="tool-card-name">
                    <span
                      className="pill-dot"
                      style={{ backgroundColor: meta.dotColor }}
                      aria-hidden="true"
                    />
                    {meta.label}
                  </span>
                  <span className="tool-card-count">
                    {count === 0
                      ? 'Prossimamente'
                      : `${count} ${count === 1 ? 'progetto' : 'progetti'}`}
                  </span>
                </div>
                <p className="tool-card-desc">{meta.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
