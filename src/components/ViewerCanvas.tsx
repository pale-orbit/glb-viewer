import { Suspense, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Grid, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useViewerStore } from '@/store/viewerStore';

interface SceneProps {
  modelScene: THREE.Group | null;
}

function Controls({ onReady }: { onReady: (controls: OrbitControlsImpl) => void }) {
  const autoRotate = useViewerStore((s) => s.autoRotate);
  const resetTrigger = useViewerStore((s) => s.resetCameraTrigger);
  const modelScene = useModelScene();
  const controlsRef = useRef<any>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (controlsRef.current) {
      onReady(controlsRef.current);
    }
  }, [onReady]);

  const fitToObject = (object: THREE.Object3D) => {
    if (!controlsRef.current) return;
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const centerXZ = new THREE.Vector3(
      (box.min.x + box.max.x) / 2,
      size.y / 2,
      (box.min.z + box.max.z) / 2,
    );
    const maxDim = Math.max(size.x, size.y, size.z);
    const fov = (camera as THREE.PerspectiveCamera).fov * (Math.PI / 180);
    let cameraDistance = Math.abs(maxDim / 2 / Math.tan(fov / 2));
    cameraDistance *= 1.8;
    const heightFactor = Math.max(1, size.y / maxDim) * 0.6;
    camera.position.set(
      centerXZ.x + cameraDistance,
      centerXZ.y + cameraDistance * heightFactor,
      centerXZ.z + cameraDistance,
    );
    camera.lookAt(centerXZ);
    controlsRef.current.target.copy(centerXZ);
    controlsRef.current.maxDistance = cameraDistance * 10;
    controlsRef.current.minDistance = cameraDistance * 0.05;
    controlsRef.current.update();
  };

  useEffect(() => {
    if (modelScene && controlsRef.current) {
      fitToObject(modelScene);
    }
  }, [modelScene, resetTrigger, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.8}
      zoomSpeed={0.9}
      panSpeed={0.8}
      screenSpacePanning={true}
      autoRotate={autoRotate}
      autoRotateSpeed={0.8}
      makeDefault
    />
  );
}

const modelContext = { current: null as THREE.Group | null };
function useModelScene() {
  return modelContext.current;
}

function ModelContent({ scene }: { scene: THREE.Group }) {
  const wireframe = useViewerStore((s) => s.wireframe);
  const materialOverride = useViewerStore((s) => s.materialOverride);
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh) {
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((mat) => {
          const m = mat as THREE.MeshStandardMaterial;
          if (m && 'wireframe' in m) {
            m.wireframe = wireframe;
            m.needsUpdate = true;
          }
          if (m && 'color' in m && materialOverride) {
            (m as any)._originalColor = (m as any)._originalColor ?? m.color.clone();
            m.color.set(materialOverride);
            m.needsUpdate = true;
          } else if (m && 'color' in m && !materialOverride && (m as any)._originalColor) {
            m.color.copy((m as any)._originalColor);
            delete (m as any)._originalColor;
            m.needsUpdate = true;
          }
        });
      }
    });
  }, [wireframe, materialOverride]);

  return <primitive ref={ref} object={scene} />;
}

function LoaderOverlay() {
  const isLoading = useViewerStore((s) => s.isLoading);
  const progress = useViewerStore((s) => s.loadProgress);
  if (!isLoading) return null;
  return (
    <Html center style={{ pointerEvents: 'none' }}>
      <div className="glass-panel rounded-xl px-6 py-4 flex flex-col items-center gap-2 min-w-[200px]">
        <div className="w-8 h-8 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full animate-spin" />
        <div className="text-white text-sm font-medium">加载中...</div>
        <div className="w-full h-1.5 bg-deep-border rounded-full overflow-hidden">
          <div
            className="h-full bg-neon-cyan transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-neon-cyan text-xs font-mono">{progress}%</div>
      </div>
    </Html>
  );
}

function EmptyHint() {
  const hasModel = useViewerStore((s) => s.modelUrl);
  const isLoading = useViewerStore((s) => s.isLoading);
  if (hasModel || isLoading) return null;
  return (
    <Html center style={{ pointerEvents: 'none' }}>
      <div className="flex flex-col items-center gap-3 opacity-50">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
        <div className="text-deep-text text-sm font-medium">拖拽 .glb 文件到此处 或 点击加载模型</div>
      </div>
    </Html>
  );
}

function Scene({ modelScene }: SceneProps) {
  const ambientIntensity = useViewerStore((s) => s.ambientIntensity);
  const directionalIntensity = useViewerStore((s) => s.directionalIntensity);
  const showAxes = useViewerStore((s) => s.showAxes);
  const showGrid = useViewerStore((s) => s.showGrid);

  modelContext.current = modelScene;

  return (
    <>
      <hemisphereLight
        args={['#ffffff', '#444466', ambientIntensity]}
      />
      <directionalLight
        position={[5, 8, 5]}
        intensity={directionalIntensity}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={100}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      <directionalLight position={[-3, 2, -3]} intensity={directionalIntensity * 0.3} />

      {showGrid && (
        <Grid
          position={[0, -0.001, 0]}
          args={[20, 20]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#334155"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#475569"
          fadeDistance={50}
          fadeStrength={1}
          infiniteGrid
        />
      )}

      {showAxes && <axesHelper args={[3]} />}

      <Suspense fallback={null}>
        {modelScene && <ModelContent scene={modelScene} />}
      </Suspense>

      <Controls onReady={() => {}} />

      <LoaderOverlay />
      <EmptyHint />
    </>
  );
}

interface ViewerCanvasProps {
  modelScene: THREE.Group | null;
}

type OrbitControlsImpl = any;

export default function ViewerCanvas({ modelScene }: ViewerCanvasProps) {
  const backgroundColor = useViewerStore((s) => s.backgroundColor);
  const bgColor = useMemo(() => new THREE.Color(backgroundColor), [backgroundColor]);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5, 5, 5], fov: 50, near: 0.01, far: 2000 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: THREE.SRGBColorSpace,
        alpha: false,
      }}
      onCreated={({ scene }) => {
        scene.background = bgColor;
      }}
    >
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 50, 200]} />
      <Scene modelScene={modelScene} />
    </Canvas>
  );
}
