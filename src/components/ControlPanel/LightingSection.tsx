import React from 'react';
import { Sun, Lightbulb } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { Slider } from '@/components/ui/Slider';

export const LightingSection: React.FC = () => {
  const ambientIntensity = useViewerStore((s) => s.ambientIntensity);
  const directionalIntensity = useViewerStore((s) => s.directionalIntensity);
  const setAmbient = useViewerStore((s) => s.setAmbientIntensity);
  const setDirectional = useViewerStore((s) => s.setDirectionalIntensity);

  return (
    <div className="section-card">
      <h3 className="section-title">
        <Sun size={16} className="text-neon-cyan" />
        光照设置
      </h3>

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-deep-bg/60 border border-deep-border flex items-center justify-center shrink-0">
            <Lightbulb size={14} className="text-yellow-300" />
          </div>
          <div className="flex-1">
            <Slider
              label="环境光强度"
              value={ambientIntensity}
              min={0}
              max={2}
              step={0.01}
              onChange={setAmbient}
              format={(v) => v.toFixed(2)}
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-deep-bg/60 border border-deep-border flex items-center justify-center shrink-0">
            <Sun size={14} className="text-orange-300" />
          </div>
          <div className="flex-1">
            <Slider
              label="方向光强度"
              value={directionalIntensity}
              min={0}
              max={3}
              step={0.01}
              onChange={setDirectional}
              format={(v) => v.toFixed(2)}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-1">
        {[
          { label: '弱光', a: 0.2, d: 0.4 },
          { label: '标准', a: 0.6, d: 1.0 },
          { label: '明亮', a: 1.0, d: 1.8 },
        ].map((preset) => (
          <button
            key={preset.label}
            className="text-[11px] py-1.5 rounded-md bg-deep-bg/60 border border-deep-border text-deep-text hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
            onClick={() => {
              setAmbient(preset.a);
              setDirectional(preset.d);
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};
