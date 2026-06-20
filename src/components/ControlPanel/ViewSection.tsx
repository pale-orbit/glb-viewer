import React from 'react';
import { Camera, RotateCw, Maximize2 } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { Slider } from '@/components/ui/Slider';
import { Switch } from '@/components/ui/Switch';

export const ViewSection: React.FC = () => {
  const autoRotate = useViewerStore((s) => s.autoRotate);
  const triggerReset = useViewerStore((s) => s.triggerResetCamera);
  const setAutoRotate = useViewerStore((s) => s.setAutoRotate);

  return (
    <div className="section-card">
      <h3 className="section-title">
        <Camera size={16} className="text-neon-cyan" />
        视角控制
      </h3>

      <div className="grid grid-cols-2 gap-2">
        <button
          className="btn-glass flex items-center justify-center gap-1.5 py-2.5"
          onClick={triggerReset}
        >
          <Maximize2 size={14} />
          自适应
        </button>
        <button
          className="btn-glass flex items-center justify-center gap-1.5 py-2.5"
          onClick={triggerReset}
        >
          <RotateCw size={14} />
          重置视角
        </button>
      </div>

      <Switch
        checked={autoRotate}
        onChange={setAutoRotate}
        label="自动旋转"
      />

      <div className="pt-2 border-t border-deep-border space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-deep-muted">鼠标交互提示</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg bg-deep-bg/50">
            <span className="w-6 h-6 rounded bg-neon-cyan/15 text-neon-cyan flex items-center justify-center font-semibold">↔</span>
            <span className="text-deep-text">左键</span>
            <span className="text-deep-muted">旋转</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg bg-deep-bg/50">
            <span className="w-6 h-6 rounded bg-neon-cyan/15 text-neon-cyan flex items-center justify-center font-semibold text-xs">±</span>
            <span className="text-deep-text">滚轮</span>
            <span className="text-deep-muted">缩放</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2 py-2 rounded-lg bg-deep-bg/50">
            <span className="w-6 h-6 rounded bg-neon-cyan/15 text-neon-cyan flex items-center justify-center font-semibold">✥</span>
            <span className="text-deep-text">右键</span>
            <span className="text-deep-muted">平移</span>
          </div>
        </div>
      </div>
    </div>
  );
};
