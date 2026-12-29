import { ChevronDown } from 'lucide-react';

export type DownloadFormat = 'mp4' | 'mp3';

interface FormatSelectProps {
  value: DownloadFormat;
  onChange: (value: DownloadFormat) => void;
  disabled?: boolean;
}

export function FormatSelect({ value, onChange, disabled }: FormatSelectProps) {
  return (
    <div className="format-select-wrapper">
      <select
        className="format-select"
        value={value}
        onChange={(e) => onChange(e.target.value as DownloadFormat)}
        disabled={disabled}
      >
        <option value="mp4">Video (MP4)</option>
        <option value="mp3">Audio (MP3)</option>
      </select>
      <ChevronDown size={16} className="format-select-icon" />
    </div>
  );
}
