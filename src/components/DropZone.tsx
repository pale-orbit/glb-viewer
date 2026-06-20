import React, { useState, useCallback, useRef } from 'react';
import { Upload, Box } from 'lucide-react';
import { useModelLoader } from '@/hooks/useModelLoader';

export const DropZone: React.FC = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const dragCounter = useRef(0);
  const { loadFromFile } = useModelLoader();

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current <= 0) {
      setIsDragOver(false);
      dragCounter.current = 0;
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);
      dragCounter.current = 0;

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        loadFromFile(file);
        e.dataTransfer.clearData();
      }
    },
    [loadFromFile]
  );

  return (
    <div
      className={`absolute inset-0 z-30 pointer-events-none transition-all duration-300 ${
        isDragOver ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`absolute inset-4 md:inset-8 lg:mr-[356px] rounded-2xl border-2 border-dashed transition-all duration-300 pointer-events-auto flex items-center justify-center ${
          isDragOver ? 'dropzone-active' : 'border-transparent'
        }`}
      >
        <div className="flex flex-col items-center gap-4 px-8 text-center max-w-md">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-neon-cyan/20 blur-xl animate-pulse-slow" />
            <div className="relative w-20 h-20 rounded-2xl bg-neon-cyan/15 border-2 border-neon-cyan/40 flex items-center justify-center">
              <Upload size={36} className="text-neon-cyan" />
            </div>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-display font-semibold text-xl text-white">
              释放以加载模型
            </h3>
            <p className="text-sm text-deep-text">
              支持 <span className="text-neon-cyan font-mono">.glb</span> 和{' '}
              <span className="text-neon-cyan font-mono">.gltf</span> 格式
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-deep-surface/60 border border-deep-border">
            <Box size={14} className="text-deep-muted" />
            <span className="text-xs text-deep-muted">
              支持多模型切换加载，自动居中并自适应
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export function useDropZoneHandlers() {
  const [isGlobalDragOver, setIsGlobalDragOver] = useState(false);
  const dragCounter = useRef(0);
  const { loadFromFile } = useModelLoader();

  React.useEffect(() => {
    const handleEnter = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      dragCounter.current++;
      setIsGlobalDragOver(true);
    };

    const handleLeave = (e: DragEvent) => {
      e.preventDefault();
      dragCounter.current--;
      if (dragCounter.current <= 0) {
        setIsGlobalDragOver(false);
        dragCounter.current = 0;
      }
    };

    const handleOver = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes('Files')) {
        e.preventDefault();
      }
    };

    const handleDrop = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes('Files')) return;
      e.preventDefault();
      setIsGlobalDragOver(false);
      dragCounter.current = 0;
      const file = e.dataTransfer.files?.[0];
      if (file) loadFromFile(file);
      e.dataTransfer.clearData();
    };

    window.addEventListener('dragenter', handleEnter);
    window.addEventListener('dragleave', handleLeave);
    window.addEventListener('dragover', handleOver);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragenter', handleEnter);
      window.removeEventListener('dragleave', handleLeave);
      window.removeEventListener('dragover', handleOver);
      window.removeEventListener('drop', handleDrop);
    };
  }, [loadFromFile]);

  return { isGlobalDragOver };
}
