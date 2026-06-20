import React from 'react';
import { Grid3x3, Compass } from 'lucide-react';
import { useViewerStore } from '@/store/viewerStore';
import { Switch } from '@/components/ui/Switch';

export const HelpersSection: React.FC = () => {
  const showAxes = useViewerStore((s) => s.showAxes);
  const showGrid = useViewerStore((s) => s.showGrid);
  const setShowAxes = useViewerStore((s) => s.setShowAxes);
  const setShowGrid = useViewerStore((s) => s.setShowGrid);

  return (
    <div className="section-card">
      <h3 className="section-title">
        <Compass size={16} className="text-neon-cyan" />
        辅助显示
      </h3>

      <div className="space-y-3">
        <div
          className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
            showAxes
              ? 'bg-neon-cyan/5 border-neon-cyan/30'
              : 'bg-deep-bg/40 border-deep-border'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                showAxes ? 'bg-neon-cyan/20' : 'bg-deep-surface'
              }`}
            >
              <Compass
                size={16}
                className={showAxes ? 'text-neon-cyan' : 'text-deep-muted'}
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-sm font-medium ${
                  showAxes ? 'text-white' : 'text-deep-text'
                }`}
              >
                坐标轴辅助线
              </span>
              <span className="text-[11px] text-deep-muted">
                红=X 绿=Y 蓝=Z
              </span>
            </div>
          </div>
          <Switch checked={showAxes} onChange={setShowAxes} />
        </div>

        <div
          className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
            showGrid
              ? 'bg-neon-cyan/5 border-neon-cyan/30'
              : 'bg-deep-bg/40 border-deep-border'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                showGrid ? 'bg-neon-cyan/20' : 'bg-deep-surface'
              }`}
            >
              <Grid3x3
                size={16}
                className={showGrid ? 'text-neon-cyan' : 'text-deep-muted'}
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-sm font-medium ${
                  showGrid ? 'text-white' : 'text-deep-text'
                }`}
              >
                地面网格
              </span>
              <span className="text-[11px] text-deep-muted">
                带距离衰减的无限网格
              </span>
            </div>
          </div>
          <Switch checked={showGrid} onChange={setShowGrid} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          className="text-[11px] py-1.5 rounded-md bg-deep-bg/60 border border-deep-border text-deep-text hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
          onClick={() => {
            setShowAxes(true);
            setShowGrid(true);
          }}
        >
          全部开启
        </button>
        <button
          className="text-[11px] py-1.5 rounded-md bg-deep-bg/60 border border-deep-border text-deep-text hover:border-neon-cyan/50 hover:text-neon-cyan transition-all"
          onClick={() => {
            setShowAxes(false);
            setShowGrid(false);
          }}
        >
          全部关闭
        </button>
      </div>
    </div>
  );
};
