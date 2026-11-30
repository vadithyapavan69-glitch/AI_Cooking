import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { VisualActionId } from '../../services/cookingVisualResolver.js';
import { buildCookingScene, SceneAnimationController } from './Cooking3DScene.js';

interface CookingVisualCanvasProps {
  actionId: VisualActionId;
  isPlaying: boolean;
  replayTrigger?: number;
  onError?: () => void;
  className?: string;
  recipe?: any;
  step?: any;
  subStep?: any;
  ingredients?: string[];
}

export const CookingVisualCanvas: React.FC<CookingVisualCanvasProps> = ({
  actionId,
  isPlaying,
  replayTrigger = 0,
  onError,
  className = '',
  recipe,
  step,
  subStep,
  ingredients
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webGlSupported, setWebGlSupported] = useState<boolean>(true);

  // References across renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const activeControllerRef = useRef<SceneAnimationController | null>(null);
  const animFrameIdRef = useRef<number>(0);
  const startTimeRef = useRef<number>(performance.now());
  const pausedTimeOffsetRef = useRef<number>(0);
  const lastPauseTimestampRef = useRef<number | null>(null);

  // Interactive smoothed camera angles
  const isDraggingRef = useRef<boolean>(false);
  const previousPointerPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const targetCameraAngleRef = useRef<{ theta: number; phi: number; radius: number }>({
    theta: 0.35,
    phi: 0.6,
    radius: 4.8
  });
  const currentCameraAngleRef = useRef<{ theta: number; phi: number; radius: number }>({
    theta: 0.35,
    phi: 0.6,
    radius: 4.8
  });

  // Check WebGL availability helper
  const checkWebGL = (): boolean => {
    try {
      const testCanvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  };

  // Initialize Three.js Renderer, Studio Lighting, and Render Loop
  useEffect(() => {
    if (!checkWebGL()) {
      setWebGlSupported(false);
      onError?.();
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfcfbf9); // Warm culinary studio atmosphere
    sceneRef.current = scene;

    // 2. Camera with pleasant culinary hero viewing angle
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    cameraRef.current = camera;
    updateCameraPosition();

    // 3. Renderer with high quality anti-aliasing & soft shadows
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      // Enable soft shadow mapping
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      rendererRef.current = renderer;
    } catch (err) {
      console.warn('[CookingVisualCanvas] WebGL context creation failed:', err);
      setWebGlSupported(false);
      onError?.();
      return;
    }

    // 4. Professional Culinary Studio 3-Point Lighting
    const ambientLight = new THREE.AmbientLight(0xfffaed, 1.3);
    scene.add(ambientLight);

    // Warm Key Light casting soft directional shadows
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.4);
    keyLight.position.set(3.8, 6.0, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.2;
    keyLight.shadow.camera.right = 3.2;
    keyLight.shadow.camera.top = 3.2;
    keyLight.shadow.camera.bottom = -3.2;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Saffron Accent Rim Light for silhouette separation
    const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.2);
    rimLight.position.set(-3.8, 3.5, -3.2);
    scene.add(rimLight);

    // Soft Cool Fill Light for shadow softness
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.7);
    fillLight.position.set(0, 2.5, -4.5);
    scene.add(fillLight);

    // Subtle warm point light over the cooking surface for culinary glow
    const cookingGlow = new THREE.PointLight(0xfef3c7, 0.8, 5);
    cookingGlow.position.set(0, 2.2, 0.5);
    scene.add(cookingGlow);

    // 5. Resize handling via ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        const newHeight = entry.contentRect.height;
        if (newWidth > 0 && newHeight > 0 && rendererRef.current && cameraRef.current) {
          cameraRef.current.aspect = newWidth / newHeight;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // 6. Animation Render Loop with Camera Smoothing (Damping)
    let lastTime = performance.now();
    const animate = (now: number) => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      const delta = (now - lastTime) / 1000;
      lastTime = now;

      // Handle pause offset
      if (!isPlaying) {
        if (lastPauseTimestampRef.current === null) {
          lastPauseTimestampRef.current = now;
        }
      } else {
        if (lastPauseTimestampRef.current !== null) {
          pausedTimeOffsetRef.current += now - lastPauseTimestampRef.current;
          lastPauseTimestampRef.current = null;
        }
      }

      const elapsed = (now - startTimeRef.current - pausedTimeOffsetRef.current) / 1000;

      // Smooth camera interpolation towards target angle (lerp)
      const cur = currentCameraAngleRef.current;
      const tgt = targetCameraAngleRef.current;
      cur.theta += (tgt.theta - cur.theta) * 0.12;
      cur.phi += (tgt.phi - cur.phi) * 0.12;
      cur.radius += (tgt.radius - cur.radius) * 0.12;
      updateCameraPosition();

      if (activeControllerRef.current) {
        activeControllerRef.current.update(elapsed, delta, isPlaying);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animFrameIdRef.current = requestAnimationFrame(animate);

    // Clean up on unmount
    return () => {
      cancelAnimationFrame(animFrameIdRef.current);
      resizeObserver.disconnect();
      if (activeControllerRef.current) {
        activeControllerRef.current.dispose();
        activeControllerRef.current = null;
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
      sceneRef.current = null;
      cameraRef.current = null;
    };
  }, []);

  // Update camera coordinates from spherical angles
  const updateCameraPosition = () => {
    if (!cameraRef.current) return;
    const { theta, phi, radius } = currentCameraAngleRef.current;
    const x = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi) + 0.38;
    const z = radius * Math.sin(phi) * Math.cos(theta);
    cameraRef.current.position.set(x, y, z);
    cameraRef.current.lookAt(0, 0.48, 0); // Focus at center of culinary action
  };

  // Re-build active scene when actionId changes or replay is triggered
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    // Dispose old controller
    if (activeControllerRef.current) {
      scene.remove(activeControllerRef.current.rootGroup);
      activeControllerRef.current.dispose();
      activeControllerRef.current = null;
    }

    // Reset clock
    startTimeRef.current = performance.now();
    pausedTimeOffsetRef.current = 0;
    lastPauseTimestampRef.current = null;

    // Reset camera target
    targetCameraAngleRef.current = {
      theta: 0.35,
      phi: 0.6,
      radius: 4.8
    };

    // Build new procedural scene with recipe and step context
    try {
      const controller = buildCookingScene(actionId, { recipe, step, subStep, ingredients });
      activeControllerRef.current = controller;
      scene.add(controller.rootGroup);
    } catch (err) {
      console.warn('[CookingVisualCanvas] Scene build failed for action:', actionId, err);
      onError?.();
    }
  }, [actionId, replayTrigger, recipe?.id, step?.stepNumber]);

  // Touch and Mouse interactive orbit controls
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - previousPointerPosRef.current.x;
    const dy = e.clientY - previousPointerPosRef.current.y;
    previousPointerPosRef.current = { x: e.clientX, y: e.clientY };

    // Orbit sensitivity
    targetCameraAngleRef.current.theta += dx * 0.007;
    targetCameraAngleRef.current.phi = Math.max(
      0.2,
      Math.min(Math.PI / 2 - 0.05, targetCameraAngleRef.current.phi - dy * 0.007)
    );
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomDelta = e.deltaY * 0.0025;
    targetCameraAngleRef.current.radius = Math.max(
      2.6,
      Math.min(7.2, targetCameraAngleRef.current.radius + zoomDelta)
    );
  };

  const handleDoubleClick = () => {
    // Reset view smoothly
    targetCameraAngleRef.current = { theta: 0.35, phi: 0.6, radius: 4.8 };
  };

  if (!webGlSupported) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onWheel={handleWheel}
      onDoubleClick={handleDoubleClick}
      title="Click and drag to rotate 3D kitchen studio. Scroll to zoom. Double-click to reset view."
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
};
