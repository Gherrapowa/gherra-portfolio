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
  const uniqueModelsCount = useMemo(() => {
    const models = new Set();
    projects.forEach((project) => {
      project.aiTools.forEach((tool) => models.add(tool));
    });
    return models.size;
  }, [projects]);

  const liveDemosCount = useMemo(
    () => projects.filter((project) => Boolean(project.demoUrl)).length,
    [projects]
  );

  const filters = useMemo(() => {
    const candidates = [
      {
        id: 'claude',
        label: aiToolsMeta.claude.label,
        count: projects.filter((p) => p.aiTools.includes('claude')).length,
      },
      {
        id: 'chatgpt',
        label: aiToolsMeta.chatgpt.label,
        count: projects.filter((p) => p.aiTools.includes('chatgpt')).length,
      },
      {
        id: 'gemini',
        label: aiToolsMeta.gemini.label,
        count: projects.filter((p) => p.aiTools.includes('gemini')).length,
      },
      {
        id: 'multi',
        label: 'Multi-AI',
        count: projects.filter((p) => p.aiTools.length > 1).length,
      },
      {
        id: 'other',
        label: aiToolsMeta.other.label,
        count: projects.filter((p) => p.aiTools.includes('other')).length,
      },
    ];

    return [
      { id: 'all', label: 'Tutti', count: projects.length },
      ...candidates.filter((item) => item.count > 0),
    ];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === 'all'
          ? true
          : activeFilter === 'multi'
            ? project.aiTools.length > 1
            : project.aiTools.includes(activeFilter);

      if (!matchesFilter) return false;
      if (!query) return true;

      const aiLabels = project.aiTools
        .map((key) => (aiToolsMeta[key] || aiToolsMeta.other).label)
        .join(' ');

      const searchable = [
        project.title,
        project.tagline,
        project.category,
        project.year,
        aiLabels,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [projects, activeFilter, searchQuery]);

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
      <Hero
        totalProjects={projects.length}
        uniqueModelsCount={uniqueModelsCount}
        liveDemosCount={liveDemosCount}
      />

      <FilterBar
        filters={filters}
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
      />

      <section className="gallery-section" aria-label="Galleria progetti">
        <div className="container">
          <div className="gallery-meta">
            <span>
              {totalCount === 0
                ? '0 progetti trovati'
                : `Mostrati ${visibleCount} di ${totalCount} ${
                    totalCount === 1 ? 'progetto' : 'progetti'
                  }`}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                className="gallery-reset-link"
                onClick={handleResetFilters}
              >
                Ripristina filtri
              </button>
            )}
          </div>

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
              <div ref={sentinelRef} className="infinite-scroll-area" aria-live="polite">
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
                ) : (
                  <div className="infinite-end">
                    <span className="infinite-end-line" aria-hidden="true" />
                    <p>
                      {totalCount === 1
                        ? 'Altri progetti in arrivo presto.'
                        : `Hai esplorato tutti i ${totalCount} progetti`}
                    </p>
                    {totalCount > 2 && (
                      <button
                        type="button"
                        className="back-to-top-btn"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      >
                        <span>Torna in cima</span>
                        <ArrowUp size={14} aria-hidden="true" />
                      </button>
                    )}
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

      <ToolsStrip projects={projects} onSelectTool={onFilterChange} />
    </>
  );
}
