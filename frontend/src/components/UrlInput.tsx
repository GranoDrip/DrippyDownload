interface UrlInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export function UrlInput({ value, onChange, onSubmit, disabled }: UrlInputProps) {
  return (
    <input
      type="url"
      className="url-input"
      placeholder="Incolla il link di YouTube..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && value.trim() && !disabled) {
          onSubmit();
        }
      }}
      disabled={disabled}
    />
  );
}
