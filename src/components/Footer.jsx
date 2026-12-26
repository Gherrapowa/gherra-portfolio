import { useEffect } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig.js';

export default function Footer({ isDarkPage = false }) {
  // The footer is mounted after the browser resolves the initial URL fragment.
  useEffect(() => {
    if (window.location.hash === '#contatti') {
      document.getElementById('contatti')?.scrollIntoView({ behavior: 'instant' });
    }
  }, []);

  return (
    <footer
      id="contatti"
      className={`site-footer ${isDarkPage ? 'footer-dark' : ''}`.trim()}
    >
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-brand">
            {siteConfig.brand} — {siteConfig.ownerName}
          </span>
          <p className="footer-note">{siteConfig.footerNote}</p>
        </div>

        <div className="footer-links">
          <a href="/privacy">Privacy e cookie</a>
          {siteConfig.contacts.email && (
            <a href={`mailto:${siteConfig.contacts.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>{siteConfig.contacts.email}</span>
            </a>
          )}

          {siteConfig.contacts.github && (
            <a href={siteConfig.contacts.github} target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}

          {siteConfig.contacts.linkedin && (
            <a href={siteConfig.contacts.linkedin} target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
