import { useState } from 'react';
import { Copy, Share2 } from 'lucide-react';

export default function SendToPc() {
  const [status, setStatus] = useState('');
  const url = window.location.origin + window.location.pathname + '#wr-scarica';
  const title = 'Webcam Remota per Windows';

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copiato. Aprilo sul PC Windows.');
    } catch {
      setStatus('manual');
    }
  }

  async function share() {
    if (!navigator.share) {
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`;
      return;
    }
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (error.name !== 'AbortError') setStatus('manual');
    }
  }

  return (
    <div className="send-pc">
      <p>Se sei sul telefono, invia questa pagina al PC e aprila su Windows 10 o 11.</p>
      <button onClick={copy}><Copy size={17} /> Copia link per il PC</button>
      <button onClick={share}><Share2 size={17} /> Condividi{navigator.share ? '' : ' via email'}</button>
      <div role="status">
        {status === 'manual' ? (
          <label>Copia il link manualmente
            <input readOnly value={url} onFocus={event => event.target.select()} />
          </label>
        ) : status}
      </div>
    </div>
  );
}
