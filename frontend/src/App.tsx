import { useState } from 'react';
import { Header } from './components/Header';
import { UrlInput } from './components/UrlInput';
import { FormatSelect, DownloadFormat } from './components/FormatSelect';
import { DownloadButton } from './components/DownloadButton';

export function App() {
  const [url, setUrl] = useState('');
  const [format, setFormat] = useState<DownloadFormat>('mp4');
  const [status, setStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    if (!url.trim()) return;
    setIsLoading(true);
    setStatus(`Pronto per scaricare in formato ${format.toUpperCase()}...`);

    // TODO: collegare la chiamata al backend Wails
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <main className="app-container">
      <Header />

      <div className="download-bar">
        <UrlInput
          value={url}
          onChange={setUrl}
          onSubmit={handleDownload}
          disabled={isLoading}
        />
        <FormatSelect
          value={format}
          onChange={setFormat}
          disabled={isLoading}
        />
        <DownloadButton
          onClick={handleDownload}
          disabled={!url.trim() || isLoading}
        />
      </div>

      {status && <p className="status-message">{status}</p>}
    </main>
  );
}

export default App;
