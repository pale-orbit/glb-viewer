import React, { useRef } from 'react';
import clsx from 'clsx';

interface ColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  label?: string;
  allowClear?: boolean;
  onClear?: () => void;
  disabled?: boolean;
}

const PRESET_COLORS = [
  '#0f172a', '#1e293b', '#334155', '#475569',
  '#ffffff', '#fef3c7', '#fecaca', '#bbf7d0',
  '#bfdbfe', '#ddd6fe', '#fbcfe8', '#fde68a',
  '#22d3ee', '#22c55e', '#ef4444', '#f59e0b',
  '#8b5cf6', '#ec4899', '#3b82f6', '#10b981',
];

export const ColorPicker: React.FC<ColorPickerProps> = ({
  value,
  onChange,
  label,
  allowClear,
  onClear,
  disabled,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSwatchClick = (color: string) => {
    if (!disabled) onChange(color);
  };

  return (
    <div className={clsx('space-y-2', disabled && 'opacity-50 pointer-events-none')}>
      {label && <div className="control-label">{label}</div>}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-8 h-8 rounded-lg border border-deep-border shadow-inner transition-transform hover:scale-105"
          style={{ backgroundColor: value }}
          title="自定义颜色"
        />
        <input
          ref={inputRef}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="sr-only"
        />
        <div className="flex-1 grid grid-cols-10 gap-1">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => handleSwatchClick(color)}
              className={clsx(
                'aspect-square rounded border transition-all',
                value.toLowerCase() === color.toLowerCase()
                  ? 'border-neon-cyan shadow-neon-sm scale-110'
                  : 'border-deep-border/60 hover:border-deep-muted'
              )}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        {allowClear && onClear && value !== null && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs text-deep-text hover:text-neon-cyan transition-colors px-2 py-1 rounded hover:bg-deep-surface"
          >
            清除
          </button>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-deep-muted uppercase">
          {value}
        </span>
      </div>
    </div>
  );
};
