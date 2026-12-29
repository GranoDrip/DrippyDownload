import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { UrlInput } from './components/UrlInput';
import { FormatSelect, DownloadFormat } from './components/FormatSelect';
import { DownloadButton } from './components/DownloadButton';
import { SelectFolder, Download } from '../bindings/changeme/downloaderservice';
import { Events } from '@wailsio/runtime';

export function App() {
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState<DownloadFormat>('mp4');
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const cancel = Events.On('download:progress', (ev: any) => {
      const value = Array.isArray(ev?.data) ? ev.data[0] : ev?.data;
      if (typeof value === 'number') {
        setProgress(Math.round(value));
      }
    });
    return () => {
      if (typeof cancel === 'function') cancel();
    };
  }, []);

  const handleDownload = async () => {
    if (!url.trim()) return;

    try {
      setIsLoading(true);
      setProgress(0);
      setStatus('Scegli la cartella di destinazione...');

      const folder = await SelectFolder();
      if (!folder) {
        setStatus('Download annullato.');
        return;
      }

      setStatus(`Download in corso (${format.toUpperCase()})...`);
      const res = await Download(url, format, folder);
      setStatus(res);
    } catch (err) {
      setStatus(`Errore: ${err}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="app-container">
      <Header />

      <div className="download-bar">
        <UrlInput value={url} onChange={setUrl} onSubmit={handleDownload} disabled={isLoading} />
        <FormatSelect value={format} onChange={setFormat} disabled={isLoading} />
        <DownloadButton onClick={handleDownload} disabled={!url.trim() || isLoading} isLoading={isLoading} />
      </div>

      {isLoading && (
        <div className="progress-wrapper">
          <div className="progress-track">
            <div
              className={`progress-fill ${progress === 0 ? 'indeterminate' : ''}`}
              style={progress > 0 ? { width: `${progress}%` } : undefined}
            />
          </div>
        </div>
      )}

      {status && (
        <p className="status-message">
          {status} {isLoading && progress > 0 ? `${progress}%` : ''}
        </p>
      )}
    </main>
  );
}

export default App;
