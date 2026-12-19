import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig, aiToolsMeta } from '../data/siteConfig.js';

export default function Header({ totalProjects, onNavigate, isDarkPage = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNav = (event, path, hash = '') => {
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(path, { hash });
  };

  const handleAnchor = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${isDarkPage ? 'header-dark' : ''}`.trim()}>
      <div className="container header-inner">
        <a
          href="/"
          className="brand-link"
          aria-label={siteConfig.brand}
          onClick={(event) => handleNav(event, '/')}
        >
          <span className="brand-dots" aria-hidden="true">
            <span style={{ backgroundColor: aiToolsMeta.claude.dotColor }} />
            <span style={{ backgroundColor: aiToolsMeta.chatgpt.dotColor }} />
            <span style={{ backgroundColor: aiToolsMeta.gemini.dotColor }} />
          </span>
          <span>{siteConfig.brand}</span>
        </a>

        <nav className="header-nav" aria-label="Navigazione principale">
          <a href="/#galleria" onClick={(event) => handleNav(event, '/', 'galleria')}>
            Galleria
          </a>
          <a href="/#statistiche" onClick={(event) => handleNav(event, '/', 'statistiche')}>
            Statistiche
          </a>
          <a href="/#ai-usate" onClick={(event) => handleNav(event, '/', 'ai-usate')}>
            AI usate
          </a>
          <a href="#contatti">Contatti</a>
        </nav>

        <div className="header-actions">
          <a
            href="/#galleria"
            className="header-count"
            title="Progetti pubblicati in galleria"
            onClick={(event) => handleNav(event, '/', 'galleria')}
          >
            {totalProjects} {totalProjects === 1 ? 'progetto' : 'progetti'}
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          aria-label="Menu mobile"
        >
          <div className="container mobile-nav-list">
            <a href="/#galleria" onClick={(event) => handleNav(event, '/', 'galleria')}>
              Galleria
            </a>
            <a href="/#statistiche" onClick={(event) => handleNav(event, '/', 'statistiche')}>
              Statistiche
            </a>
            <a href="/#ai-usate" onClick={(event) => handleNav(event, '/', 'ai-usate')}>
              AI usate
            </a>
            <a href="#contatti" onClick={handleAnchor}>
              Contatti
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
