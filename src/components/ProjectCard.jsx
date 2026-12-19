import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { aiToolsMeta } from '../data/siteConfig.js';

export default function ProjectCard({ project, onNavigate }) {
  const projectHref = `/progetti/${project.id}`;
  const accentColor = project.theme?.accent || '#161614';

  const handleOpenProject = (event) => {
    event.preventDefault();
    onNavigate(projectHref);
  };

  return (
    <article
      className="project-card"
      style={{ '--card-accent': accentColor }}
    >
      <div className="card-accent-stripe" aria-hidden="true" />

      <div className="card-preview">
        <a
          href={projectHref}
          className="card-preview-trigger"
          onClick={handleOpenProject}
          aria-label={`Apri la pagina di ${project.title}`}
        >
          <img src={project.coverImage} alt={project.coverAlt} loading="lazy" />
        </a>

        <div className="card-preview-actions">
          <a
            href={projectHref}
            className="preview-chip-btn primary"
            onClick={handleOpenProject}
          >
            <span>{project.isExample === false ? 'Apri vetrina' : 'Apri pagina'}</span>
            <ArrowRight size={13} aria-hidden="true" />
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="preview-chip-btn"
              aria-label={`Apri demo live di ${project.title}`}
            >
              <span>Demo live</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="card-body">
        <div className="card-top-meta">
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
            {project.isExample === false && (
              <span className="real-project-badge">
                {project.badgeLabel || 'Progetto reale'}
              </span>
            )}
          </div>

          <span className="card-year">{project.year}</span>
        </div>

        <a
          href={projectHref}
          className="card-title-btn"
          onClick={handleOpenProject}
        >
          <h3 className="card-title">{project.title}</h3>
          <p className="card-tagline">{project.tagline}</p>
        </a>

        {project.codeStats && (
          <div className="card-code-meta" aria-label="Statistiche codice del progetto">
            <span>{project.codeStats.lines} righe</span>
            <span aria-hidden="true">·</span>
            <span>{project.codeStats.files} file</span>
            <span aria-hidden="true">·</span>
            <span>{project.codeStats.primaryLang}</span>
          </div>
        )}

        <div className="card-footer">
          <span className="card-category">{project.category}</span>

          <div className="card-actions-inline">
            <a
              href={projectHref}
              className="card-text-action"
              onClick={handleOpenProject}
            >
              <span>Apri progetto</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-text-action demo"
              >
                <span>Demo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
