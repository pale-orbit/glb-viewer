import { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { useViewerStore } from '@/store/viewerStore';

export interface LoadedModel {
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
}

export function useModelLoader() {
  const setModel = useViewerStore((s) => s.setModel);
  const clearModel = useViewerStore((s) => s.clearModel);
  const setLoading = useViewerStore((s) => s.setLoading);
  const setProgress = useViewerStore((s) => s.setProgress);
  const setError = useViewerStore((s) => s.setError);
  const modelUrl = useViewerStore((s) => s.modelUrl);

  const loaderRef = useRef<GLTFLoader | null>(null);
  const [loaded, setLoaded] = useState<LoadedModel | null>(null);

  useEffect(() => {
    loaderRef.current = new GLTFLoader();
    return () => {
      loaderRef.current = null;
    };
  }, []);

  const loadFromFile = useCallback((file: File) => {
    if (!file.name.toLowerCase().endsWith('.glb') && !file.name.toLowerCase().endsWith('.gltf')) {
      setError('请选择 .glb 或 .gltf 格式的文件');
      return;
    }

    setLoading(true);
    setProgress(0);
    setError(null);

    const previousUrl = useViewerStore.getState().modelUrl;
    if (previousUrl) URL.revokeObjectURL(previousUrl);

    const url = URL.createObjectURL(file);
    setModel(url, file.name);
  }, [setModel, setLoading, setProgress, setError]);

  useEffect(() => {
    if (!modelUrl || !loaderRef.current) return;

    let cancelled = false;
    setLoading(true);
    setProgress(0);

    loaderRef.current.load(
      modelUrl,
      (gltf) => {
        if (cancelled) return;
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        gltf.scene.position.x = -center.x;
        gltf.scene.position.z = -center.z;
        gltf.scene.position.y = -box.min.y;
        gltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
          }
        });
        setLoaded({ scene: gltf.scene, animations: gltf.animations || [] });
        setLoading(false);
        setProgress(100);
      },
      (event) => {
        if (event.total > 0) {
          const percent = Math.round((event.loaded / event.total) * 100);
          setProgress(percent);
        }
      },
      (err) => {
        if (cancelled) return;
        console.error(err);
        setError('模型加载失败，请检查文件是否有效');
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [modelUrl, setLoading, setProgress, setError]);

  useEffect(() => {
    return () => {
      if (loaded) {
        loaded.scene.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else if (mat) mat.dispose();
        });
      }
    };
  }, [loaded]);

  return {
    loadedModel: loaded,
    setLoadedModel: setLoaded,
    loadFromFile,
    clearModel,
  };
}
