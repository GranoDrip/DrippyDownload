import { Download } from 'lucide-react';

interface DownloadButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export function DownloadButton({ onClick, disabled }: DownloadButtonProps) {
  return (
    <button
      type="button"
      className="download-btn"
      onClick={onClick}
      disabled={disabled}
      aria-label="Scarica"
    >
      <Download size={18} />
    </button>
  );
}
