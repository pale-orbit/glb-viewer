import React from 'react';
import clsx from 'clsx';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, disabled }) => {
  return (
    <label
      className={clsx(
        'flex items-center justify-between cursor-pointer select-none',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      {label && <span className="control-label">{label}</span>}
      <div
        className={clsx(
          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-all duration-200',
          checked ? 'bg-neon-cyan/80 shadow-neon-sm' : 'bg-deep-border'
        )}
      >
        <span
          className={clsx(
            'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 shadow-sm',
            checked ? 'translate-x-[18px]' : 'translate-x-0.5'
          )}
        />
        <input
          type="checkbox"
          className="absolute opacity-0 w-full h-full cursor-pointer"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
      </div>
    </label>
  );
};
