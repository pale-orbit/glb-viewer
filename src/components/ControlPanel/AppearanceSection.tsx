import React from 'react';
import { Palette, Layers } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { ColorPicker } from '@/components/ui/ColorPicker';
import { Switch } from '@/components/ui/Switch';

export const AppearanceSection: React.FC = () => {
  const backgroundColor = useViewerStore((s) => s.backgroundColor);
  const wireframe = useViewerStore((s) => s.wireframe);
  const materialOverride = useViewerStore((s) => s.materialOverride);
  const setBackgroundColor = useViewerStore((s) => s.setBackgroundColor);
  const setWireframe = useViewerStore((s) => s.setWireframe);
  const setMaterialOverride = useViewerStore((s) => s.setMaterialOverride);

  return (
    <div className="section-card">
      <h3 className="section-title">
        <Palette size={16} className="text-neon-cyan" />
        外观渲染
      </h3>

      <div className="space-y-4">
        <ColorPicker
          label="背景颜色"
          value={backgroundColor}
          onChange={setBackgroundColor}
        />

        <Switch
          checked={wireframe}
          onChange={setWireframe}
          label={
            <span className="flex items-center gap-1.5">
              <Layers size={12} />
              线框模式
            </span>
          }
        />

        <ColorPicker
          label="材质颜色覆盖"
          value={materialOverride ?? '#22d3ee'}
          onChange={(c) => setMaterialOverride(c)}
          allowClear
          onClear={() => setMaterialOverride(null)}
          disabled={!materialOverride && false}
        />

        <div className="grid grid-cols-4 gap-2">
          {[
            { name: '深空', bg: '#0f172a' },
            { name: '午夜', bg: '#1e1b4b' },
            { name: '森林', bg: '#052e16' },
            { name: '暖色', bg: '#292524' },
          ].map((preset) => (
            <button
              key={preset.name}
              className="flex flex-col items-center gap-1 p-1.5 rounded-md border border-deep-border hover:border-neon-cyan/50 transition-all"
              onClick={() => setBackgroundColor(preset.bg)}
              title={preset.name}
            >
              <div
                className="w-full aspect-square rounded"
                style={{ backgroundColor: preset.bg }}
              />
              <span className="text-[10px] text-deep-text">{preset.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
