import { Search, X } from 'lucide-react';
import { aiToolsMeta } from '../data/siteConfig.js';

export default function FilterBar({
  filters,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  return (
    <section id="galleria" className="filter-section" aria-label="Filtri della galleria">
      <div className="container">
        <div className="filter-bar">
          <div className="filter-pills" role="tablist" aria-label="Filtra per modello AI">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              const toolMeta = aiToolsMeta[filter.id];

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => onFilterChange(filter.id)}
                >
                  {toolMeta && (
                    <span
                      className="pill-dot"
                      style={{ backgroundColor: toolMeta.dotColor }}
                      aria-hidden="true"
                    />
                  )}
                  {filter.id === 'multi' && (
                    <span
                      className="pill-dot"
                      style={{
                        background:
                          'linear-gradient(135deg, #D97757 0%, #10A37F 50%, #3B82F6 100%)',
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{filter.label}</span>
                  <span className="pill-count">{filter.count}</span>
                </button>
              );
            })}
          </div>

          <div className="search-wrap">
            <Search className="search-icon" size={15} aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              placeholder="Cerca titolo, categoria o AI..."
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              aria-label="Cerca progetti"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => onSearchChange('')}
                aria-label="Cancella ricerca"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
