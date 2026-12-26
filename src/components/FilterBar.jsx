import { useEffect, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { aiToolsMeta } from '../data/siteConfig.js';

export default function FilterBar({
  count,
  filters,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) {
  const [searchOpen, setSearchOpen] = useState(Boolean(searchQuery));
  const [filtersOpen, setFiltersOpen] = useState(filters[0].count > 4);
  useEffect(() => {
    if (activeFilter !== 'all') setFiltersOpen(true);
  }, [activeFilter]);
  return (
    <section id="galleria" className="filter-section" aria-label="Filtri della galleria">
      <div className="container">
        <div className="catalog">
          <h2>Progetti <span aria-live="polite">{count}</span></h2>
          <button aria-label={searchOpen ? "Chiudi e cancella ricerca" : "Cerca progetti"} aria-expanded={searchOpen}
            onClick={() => {
              if (searchOpen) onSearchChange('');
              setSearchOpen(!searchOpen);
            }}>
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
          <button aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}>
            <SlidersHorizontal size={17} /> {activeFilter === 'all' || filtersOpen ? 'Filtri' : filters.find(f => f.id === activeFilter)?.label}
          </button>
        </div>
        {filtersOpen && (
          <div className="filter-pills" role="group" aria-label="Filtra per modello AI">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              const toolMeta = aiToolsMeta[filter.id];

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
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

        )}
        {searchOpen && <div className="search-wrap">
            <Search className="search-icon" size={15} aria-hidden="true" />
            <input
              autoFocus={!searchQuery}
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
        </div>}
      </div>
    </section>
  );
}
