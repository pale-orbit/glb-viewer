import React from 'react';
import { Maximize2, RotateCw, Upload, Box } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { useModelLoader } from '@/hooks/useModelLoader';
import clsx from 'clsx';

export const TopBar: React.FC = () => {
  const modelName = useViewerStore((s) => s.modelName);
  const triggerReset = useViewerStore((s) => s.triggerResetCamera);
  const { loadFromFile } = useModelLoader();

  const handleFileBtn = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.glb,.gltf';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) loadFromFile(file);
    };
    input.click();
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-20 lg:right-[340px]">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-neon-cyan/30 rounded-lg blur-md" />
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-neon-cyan/25 to-neon-cyan/5 border border-neon-cyan/40 flex items-center justify-center shadow-neon-sm">
              <Box size={18} className="text-neon-cyan" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-white text-base tracking-tight leading-none">
              GLB Viewer
            </span>
            <span className="text-[10px] text-deep-muted mt-0.5">
              {modelName ? (
                <span className="text-deep-text truncate max-w-[200px] inline-block align-bottom">
                  {modelName}
                </span>
              ) : (
                '3D 模型 Web 查看器'
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className={clsx(
              'btn-glass flex items-center gap-1.5 hidden sm:flex',
              !modelName && 'border-neon-cyan/40 text-neon-cyan bg-neon-cyan/5'
            )}
            onClick={handleFileBtn}
          >
            <Upload size={14} />
            加载模型
          </button>
          <button
            className="btn-glass flex items-center gap-1.5"
            onClick={triggerReset}
            title="重置视角 & 自适应大小"
          >
            <Maximize2 size={14} className="hidden sm:inline" />
            <RotateCw size={14} />
            <span className="hidden sm:inline">自适应</span>
          </button>
        </div>
      </div>
    </header>
  );
};
