import React from 'react';

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  unit?: string;
  format?: (v: number) => string;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  min,
  max,
  step = 0.01,
  onChange,
  label,
  unit,
  format,
}) => {
  const displayValue = format ? format(value) : value.toFixed(2);

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex justify-between items-center">
          <span className="control-label">{label}</span>
          <span className="text-xs text-neon-cyan font-mono">
            {displayValue}{unit ?? ''}
          </span>
        </div>
      )}
      <input
        type="range"
        className="input-range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
};
