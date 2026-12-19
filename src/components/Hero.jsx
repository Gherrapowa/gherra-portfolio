import { siteConfig } from '../data/siteConfig.js';

export default function Hero() {
  return (
    <section id="top" className="container intro">
      <p>Ciao, sono {siteConfig.ownerName} <span aria-hidden="true">👋</span></p>
      <h1>Trasformo idee <em>in app.</em></h1>
      <p>{siteConfig.subtitle}</p>
    </section>
  );
}
