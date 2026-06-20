import { create } from 'zustand';

interface ViewerState {
  modelUrl: string | null;
  modelName: string | null;
  isLoading: boolean;
  loadProgress: number;
  error: string | null;

  autoRotate: boolean;
  resetCameraTrigger: number;

  ambientIntensity: number;
  directionalIntensity: number;

  backgroundColor: string;
  wireframe: boolean;
  materialOverride: string | null;

  showAxes: boolean;
  showGrid: boolean;
}

interface ViewerActions {
  setModel: (url: string, name: string) => void;
  clearModel: () => void;
  setLoading: (loading: boolean) => void;
  setProgress: (p: number) => void;
  setError: (err: string | null) => void;

  triggerResetCamera: () => void;
  setAutoRotate: (on: boolean) => void;

  setAmbientIntensity: (v: number) => void;
  setDirectionalIntensity: (v: number) => void;

  setBackgroundColor: (hex: string) => void;
  setWireframe: (on: boolean) => void;
  setMaterialOverride: (hex: string | null) => void;

  setShowAxes: (on: boolean) => void;
  setShowGrid: (on: boolean) => void;
}

export const useViewerStore = create<ViewerState & ViewerActions>((set) => ({
  modelUrl: null,
  modelName: null,
  isLoading: false,
  loadProgress: 0,
  error: null,

  autoRotate: false,
  resetCameraTrigger: 0,

  ambientIntensity: 0.6,
  directionalIntensity: 1.0,

  backgroundColor: '#0f172a',
  wireframe: false,
  materialOverride: null,

  showAxes: false,
  showGrid: false,

  setModel: (url, name) => {
    set({ modelUrl: url, modelName: name, error: null });
  },
  clearModel: () => {
    set((state) => {
      if (state.modelUrl) URL.revokeObjectURL(state.modelUrl);
      return { modelUrl: null, modelName: null, error: null };
    });
  },
  setLoading: (loading) => set({ isLoading: loading }),
  setProgress: (p) => set({ loadProgress: p }),
  setError: (err) => set({ error: err, isLoading: false }),

  triggerResetCamera: () =>
    set((state) => ({ resetCameraTrigger: state.resetCameraTrigger + 1 })),
  setAutoRotate: (on) => set({ autoRotate: on }),

  setAmbientIntensity: (v) => set({ ambientIntensity: Math.max(0, Math.min(2, v)) }),
  setDirectionalIntensity: (v) => set({ directionalIntensity: Math.max(0, Math.min(3, v)) }),

  setBackgroundColor: (hex) => set({ backgroundColor: hex }),
  setWireframe: (on) => set({ wireframe: on }),
  setMaterialOverride: (hex) => set({ materialOverride: hex }),

  setShowAxes: (on) => set({ showAxes: on }),
  setShowGrid: (on) => set({ showGrid: on }),
}));
