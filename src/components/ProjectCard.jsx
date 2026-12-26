import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onNavigate }) {
  const { id, title, demoUrl, preview = {} } = project;
  const href = project.path || `/progetti/${id}`;
  function open(event) {
    if (project.path || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(href);
  }

  return (
    <article className={`showcase ${id}`}>
      <div className="product-tags">
        {(preview.tags || [project.category]).map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <h3><a href={href} onClick={open}>{title}</a></h3>
      <p>{preview.summary || project.tagline}</p>
      <div className="devices">
        <img src={preview.desktop || project.coverImage} alt={project.coverAlt} />
        {preview.phone && <img className="phone" src={preview.phone} alt="" />}
      </div>
      <div className="product-links">
        {demoUrl && (
          <a href={demoUrl} target="_blank" rel="noopener noreferrer">
            Prova ora <ArrowUpRight size={17} />
          </a>
        )}
        <a href={href} onClick={open}>
          {demoUrl ? 'Dettagli' : 'Scopri l’app'} <ArrowRight size={17} />
        </a>
      </div>
    </article>
  );
}
