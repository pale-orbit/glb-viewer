import { useEffect } from 'react';
import ViewerCanvas from '@/components/ViewerCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { TopBar } from '@/components/TopBar';
import { useDropZoneHandlers } from '@/components/DropZone';
import { useModelLoader } from '@/hooks/useModelLoader';

export default function Home() {
  const { loadedModel } = useModelLoader();
  const { isGlobalDragOver } = useDropZoneHandlers();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="relative w-full h-full flex bg-deep-bg overflow-hidden">
      <div className="relative flex-1 min-w-0">
        <TopBar />

        {isGlobalDragOver && (
          <div className="absolute inset-0 z-40 bg-deep-bg/80 backdrop-blur-sm flex items-center justify-center pointer-events-none animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-neon-cyan/20 rounded-3xl blur-3xl animate-pulse-slow" />
              <div className="relative px-12 py-10 rounded-3xl border-2 border-dashed border-neon-cyan/60 bg-neon-cyan/5 flex flex-col items-center gap-4">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <div className="text-center space-y-1">
                  <h3 className="font-display font-semibold text-2xl text-white">
                    释放以加载 GLB 模型
                  </h3>
                  <p className="text-sm text-deep-text">
                    支持 <span className="text-neon-cyan font-mono">.glb</span> 和{' '}
                    <span className="text-neon-cyan font-mono">.gltf</span> 文件格式
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <ViewerCanvas modelScene={loadedModel?.scene ?? null} />
      </div>

      <ControlPanel />
    </div>
  );
}
