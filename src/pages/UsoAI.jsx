import { createRoot } from 'react-dom/client';
import { ArrowLeft, Download, ShieldCheck, Info } from 'lucide-react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import ScrollProgress from '../components/ScrollProgress.jsx';
import '../index.css';
import '../portfolio.css';
import './UsoAI.css';

const services = [
  ['Claude', 'Claude Code con piano Pro, Max o Ultra', 'get_usage', '2 minuti'],
  ['ChatGPT', 'Codex di OpenAI con accesso tramite ChatGPT', 'codex app-server · account/rateLimits/read', '60 secondi'],
  ['Antigravity', 'Comando agy dalla versione 1.5.22', 'agy usage --json', '2 minuti'],
];

const views = {
  rimanente: 'Widget Uso AI con la percentuale rimanente di Claude, ChatGPT e Antigravity',
  consumata: 'Widget Uso AI con la percentuale consumata',
  accesso: 'Widget Uso AI al primo avvio con il link Accedi sotto Claude',
};

function Widget({ view, primary = false }) {
  return (
    <figure>
      <img src={`/uso-ai/widget-${view}.png`} alt={views[view]} width="330"
        height={view === 'accesso' ? 387 : 439} loading={primary ? 'eager' : 'lazy'} />
      <figcaption>{primary ? 'Dati di esempio' : {
        consumata: 'Percentuale consumata', rimanente: 'Percentuale rimanente', accesso: 'Primo avvio',
      }[view]}</figcaption>
    </figure>
  );
}

function UsoAI() {
  return (
    <>
      <ScrollProgress color="#94f3cc" />
      <Header onNavigate={(path, { hash }) => window.location.assign(hash ? path + '#' + hash : path)} />
      <main className="usage container">
        <a className="usage-back" href="/#galleria"><ArrowLeft size={17} /> Tutti i progetti</a>
        <section className="usage-hero usage-split">
          <div>
            <div className="usage-brand"><img src="/uso-ai/icona.png" width="46" height="46" alt="Icona di Uso AI" />Uso AI</div>
            <h1>Quanto ti resta di <span>Claude, ChatGPT e Antigravity</span></h1>
            <p>Un widget per Windows che mostra i limiti dei tre servizi in un solo riquadro, con il tempo che manca all’azzeramento.</p>
            <a className="usage-download" href="https://raw.githubusercontent.com/Gherrapowa/gherra-portfolio/38dffb4792b0c58b3c44d9bfb090c3f13779844a/public/uso-ai/UsoAI.zip" download="UsoAI.zip"><Download size={19} /> Scarica per Windows</a>
            <small>Versione 1.1.0 · Windows 10 e 11 · 72 KB</small>
          </div>
          <Widget view="rimanente" primary />
        </section>

        <section>
          <h2>Come funziona</h2>
          <p>Uso AI legge in background i limiti dai programmi installati sul PC. Se una lettura fallisce, conserva l’ultimo dato valido e riprova automaticamente.</p>
          <div className="usage-services">
            {services.map(([name, requirement, source, interval]) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{requirement}</p>
                <code>{source}</code>
                <strong>Ogni {interval}</strong>
              </article>
            ))}
          </div>
          <p>Puoi trascinare il widget dove preferisci e ritrovarlo nella stessa posizione. Con il tasto destro scegli se tenerlo in primo piano e avviarlo con Windows. L’icona accanto all’orologio permette di nasconderlo e riaprirlo.</p>
        </section>

        <section>
          <h2>Due modi di leggere i limiti</h2>
          <p>La vista iniziale mostra quanto ti resta. Con il tasto destro seleziona «Mostra % consumata» per vedere quanto hai già usato. I colori indicano sempre il consumo.</p>
          <ul className="usage-key"><li>Verde · meno del 70%</li><li>Arancione · dal 70% a meno del 90%</li><li>Rosso · dal 90%</li></ul>
          <div className="usage-views">
            <Widget view="rimanente" />
            <Widget view="consumata" />
          </div>
        </section>

        <section className="usage-split">
          <div>
            <h2>Per iniziare</h2>
            <p>Il widget è scritto in C# con WinForms e usa .NET Framework 4.x, già incluso in Windows 10 e 11. Non serve installarlo.</p>
            <ol>
              <li>Estrai lo ZIP in una cartella fissa.</li>
              <li>Apri <code>UsoAI.exe</code>.</li>
              <li>Clicca «Accedi» dove richiesto e conferma nel browser.</li>
            </ol>
            <aside>Il programma non è firmato, quindi Windows può mostrare un avviso. Il codice sorgente è nello ZIP e puoi leggerlo prima di aprire il programma.</aside>
          </div>
          <Widget view="accesso" />
        </section>

        <section className="usage-notes">
          <div>
            <ShieldCheck aria-hidden="true" />
            <h2>Privacy</h2>
            <p>Il widget non legge password o token e non invia dati a server propri. L’accesso avviene tramite i programmi dei rispettivi servizi. La lettura dei limiti non usa i modelli.</p>
          </div>
          <div>
            <Info aria-hidden="true" />
            <h2>Da sapere</h2>
            <ul>
              <li>ChatGPT mostra i limiti di Codex. Il numero di messaggi della chat è escluso.</li>
              <li>La quota «Claude/GPT» di Antigravity è separata dagli account Claude e ChatGPT.</li>
              <li>La lettura di Claude usa una funzione sperimentale che potrebbe smettere di funzionare dopo un aggiornamento di Claude Code.</li>
            </ul>
          </div>
        </section>
        <p className="usage-credit">Progetto indipendente, non affiliato ad Anthropic, OpenAI o Google. I nomi appartengono ai rispettivi proprietari.</p>
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<UsoAI />);
