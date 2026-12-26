import { useMemo } from 'react';
import { ArrowUp } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import FilterBar from '../components/FilterBar.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import StatsSection from '../components/StatsSection.jsx';
import ToolsStrip from '../components/ToolsStrip.jsx';
import Reveal from '../components/Reveal.jsx';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll.js';
import { aiToolsMeta } from '../data/siteConfig.js';

export default function HomePage({
  projects,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  onNavigate,
}) {
  const results = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter(project => [
      project.title, project.tagline, project.category, project.year,
      project.preview?.summary, ...(project.preview?.tags || []),
      ...project.aiTools.map(key => aiToolsMeta[key]?.label),
    ].join(' ').toLowerCase().includes(query));
  }, [projects, searchQuery]);

  const matches = (project, id) => id === 'all' ||
    (id === 'multi' ? project.aiTools.length > 1 : project.aiTools.includes(id));
  const filters = [
    { id: 'all', label: 'Tutti' },
    ...Object.values(aiToolsMeta),
    { id: 'multi', label: 'Multi-AI' },
  ].filter(({ id }) => projects.some(p => matches(p, id)))
    .map(({ id, label }) => ({ id, label, count: results.filter(p => matches(p, id)).length }));
  const filteredProjects = results.filter(p => matches(p, activeFilter));

  const {
    visibleItems,
    visibleCount,
    totalCount,
    hasMore,
    isLoadingMore,
    loadMore,
    sentinelRef,
  } = useInfiniteScroll(filteredProjects, {
    pageSize: 4,
    resetKey: `${activeFilter}|${searchQuery}`,
  });

  const handleResetFilters = () => {
    onFilterChange('all');
    onSearchChange('');
  };

  const hasActiveFilters = activeFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <>
      <Hero />
      <FilterBar
        count={totalCount}
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
      />

      <section className="gallery-section" aria-label="Galleria progetti">
        <div className="container">
          {hasActiveFilters && <div className="gallery-meta">
            <span>
              {totalCount === 0
                ? '0 progetti trovati'
                : `Mostrati ${visibleCount} di ${totalCount} ${
                    totalCount === 1 ? 'progetto' : 'progetti'
                  }`}
            </span>

              <button
                type="button"
                className="gallery-reset-link"
                onClick={handleResetFilters}
              >
                Ripristina filtri
              </button>
          </div>}

          {visibleItems.length > 0 ? (
            <>
              <div
                className={`gallery-grid ${
                  visibleItems.length === 1 ? 'gallery-grid-single' : ''
                }`.trim()}
              >
                {visibleItems.map((project, index) => (
                  <Reveal
                    key={project.id}
                    delay={(index % 4) * 65}
                    className="gallery-card-slot"
                  >
                    <ProjectCard project={project} onNavigate={onNavigate} />
                  </Reveal>
                ))}
              </div>

              {/* Infinite scroll sentinel & status */}
              <div ref={sentinelRef} className={totalCount > 2 ? "infinite-scroll-area" : undefined} aria-live="polite">
                {hasMore ? (
                  <div className="infinite-loader">
                    {isLoadingMore ? (
                      <>
                        <div className="loader-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span>Caricamento altri progetti...</span>
                      </>
                    ) : (
                      <button type="button" className="btn-ghost" onClick={loadMore}>
                        Carica altri ({totalCount - visibleCount} rimasti)
                      </button>
                    )}
                  </div>
                ) : totalCount > 2 && (
                  <div className="infinite-end">
                    <span className="infinite-end-line" aria-hidden="true" />
                    <p>Hai esplorato tutti i {totalCount} progetti</p>
                      <button
                        type="button"
                        className="back-to-top-btn"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      >
                        <span>Torna in cima</span>
                        <ArrowUp size={14} aria-hidden="true" />
                      </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>Nessun progetto trovato</h3>
              <p>Prova a cambiare modello AI o a cancellare il testo cercato.</p>
              <button type="button" className="btn-dark" onClick={handleResetFilters}>
                Mostra tutti i progetti
              </button>
            </div>
          )}
        </div>
      </section>

      <StatsSection onNavigate={onNavigate} />

      <ToolsStrip projects={projects} onSelectTool={id => { onSearchChange(''); onFilterChange(id); }} />
    </>
  );
}
