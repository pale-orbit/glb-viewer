import React, { useRef } from 'react';
import { useRef as useReactRef } from 'react';
import { Upload, FolderOpen, FileBox } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { useModelLoader } from '@/hooks/useModelLoader';

export const FileSection: React.FC = () => {
  const inputRef = useReactRef<HTMLInputElement>(null);
  const modelName = useViewerStore((s) => s.modelName);
  const isLoading = useViewerStore((s) => s.isLoading);
  const error = useViewerStore((s) => s.error);
  const { loadFromFile, clearModel } = useModelLoader();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFromFile(file);
    e.target.value = '';
  };

  return (
    <div className="section-card">
      <h3 className="section-title">
        <FileBox size={16} className="text-neon-cyan" />
        模型文件
      </h3>

      <input
        ref={inputRef}
        type="file"
        accept=".glb,.gltf"
        className="sr-only"
        onChange={handleFileChange}
      />

      {modelName ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-deep-bg/60 border border-deep-border">
            <FileBox size={16} className="text-neon-cyan shrink-0" />
            <span className="text-sm text-white truncate flex-1" title={modelName}>
              {modelName}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              className="btn-glass flex-1 flex items-center justify-center gap-1.5"
              onClick={() => inputRef.current?.click()}
              disabled={isLoading}
            >
              <Upload size={14} />
              更换模型
            </button>
            <button
              className="btn-glass px-3 text-red-400 hover:text-red-400 hover:border-red-400/50"
              onClick={clearModel}
              disabled={isLoading}
              title="移除模型"
            >
              <FolderOpen size={14} className="rotate-180" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <button
            className="btn-primary w-full flex items-center justify-center gap-2 py-3"
            onClick={() => inputRef.current?.click()}
            disabled={isLoading}
          >
            <Upload size={16} />
            选择 GLB 模型
          </button>
          <p className="text-[11px] text-deep-muted text-center">
            支持 .glb 和 .gltf 格式，或直接拖拽文件到页面
          </p>
        </div>
      )}

      {error && (
        <div className="text-xs text-red-400 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20">
          {error}
        </div>
      )}
    </div>
  );
};
