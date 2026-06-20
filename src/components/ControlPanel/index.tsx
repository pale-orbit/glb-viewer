import React, { useState } from 'react';
import { Settings, X } from 'lucide-react';
import { FileSection } from './FileSection';
import { ViewSection } from './ViewSection';
import { LightingSection } from './LightingSection';
import { AppearanceSection } from './AppearanceSection';
import { HelpersSection } from './HelpersSection';

export const ControlPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <button
        className="fixed top-4 right-4 z-40 lg:hidden btn-glass !p-2.5 shadow-panel"
        onClick={() => setIsOpen(true)}
        aria-label="打开控制面板"
      >
        <Settings size={18} className="text-neon-cyan" />
      </button>

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[380px] z-50 transform transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        } lg:relative lg:translate-x-0 lg:!w-[340px] lg:flex-shrink-0`}
      >
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsOpen(false)}
        />

        <div className="relative h-full w-full lg:w-full ml-auto glass-panel border-l border-deep-border/80 shadow-panel overflow-hidden flex flex-col animate-slide-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-deep-border/60 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-neon-cyan/15 border border-neon-cyan/30 flex items-center justify-center">
                <Settings size={15} className="text-neon-cyan" />
              </div>
              <h2 className="font-display font-semibold text-sm text-white tracking-wide">
                控制面板
              </h2>
            </div>
            <button
              className="lg:hidden p-1.5 rounded-md text-deep-text hover:text-white hover:bg-deep-surface transition-colors"
              onClick={() => setIsOpen(false)}
              aria-label="关闭面板"
            >
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            <FileSection />
            <ViewSection />
            <LightingSection />
            <AppearanceSection />
            <HelpersSection />
          </div>

          <div className="px-4 py-2.5 border-t border-deep-border/60 shrink-0">
            <p className="text-[10px] text-deep-muted text-center">
              GLB Viewer · React + Three.js + R3F
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
