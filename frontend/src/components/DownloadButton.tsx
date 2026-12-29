import { Download, Loader2 } from 'lucide-react';

interface DownloadButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function DownloadButton({ onClick, disabled, isLoading }: DownloadButtonProps) {
  return (
    <button
      type="button"
      className="download-btn"
      onClick={onClick}
      disabled={disabled}
      aria-label="Scarica"
    >
      {isLoading ? <Loader2 size={18} className="spin" /> : <Download size={18} />}
    </button>
  );
}
