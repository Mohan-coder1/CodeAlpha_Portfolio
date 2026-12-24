import { Component, type ErrorInfo, type ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import HeroScene from './HeroScene';
import Hero3DFallback from './Hero3DFallback';
import { isWebGLAvailable } from '../../utils/webgl';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully switches to Hero3DFallback without surfacing uncaught render errors
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface WebGLStageProps {
  inView: boolean;
  reducedMotion: boolean;
  onCoreInteract?: () => void;
  onContextLost: () => void;
}

function WebGLStage({ inView, reducedMotion, onCoreInteract, onContextLost }: WebGLStageProps) {
  const unmountingRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const listenerRef = useRef<((e: Event) => void) | null>(null);

  useEffect(() => {
    unmountingRef.current = false;
    return () => {
      // R3F calls forceContextLoss on unmount; mark intentional unmount so
      // toggling back from fallback mode restores the 3D scene cleanly.
      unmountingRef.current = true;
      if (canvasRef.current && listenerRef.current) {
        canvasRef.current.removeEventListener('webglcontextlost', listenerRef.current);
      }
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.4], fov: 46, near: 0.1, far: 45 }}
      frameloop={inView ? 'always' : 'demand'}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={({ gl }) => {
        const el = gl.domElement;
        canvasRef.current = el;
        const handleLost = (event: Event) => {
          event.preventDefault();
          if (!unmountingRef.current) {
            onContextLost();
          }
        };
        listenerRef.current = handleLost;
        el.addEventListener('webglcontextlost', handleLost, { once: true });
      }}
    >
      <HeroScene reducedMotion={reducedMotion} onCoreInteract={onCoreInteract} />
    </Canvas>
  );
}

interface HeroCanvasProps {
  forceFallback?: boolean;
  onCoreInteract?: () => void;
  onWebGLStatusChange?: (active: boolean) => void;
}

export default function HeroCanvas({
  forceFallback = false,
  onCoreInteract,
  onWebGLStatusChange,
}: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported] = useState<boolean>(() => isWebGLAvailable());
  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (!forceFallback && webglSupported) {
      setContextLost(false);
    }
  }, [forceFallback, webglSupported]);

  const shouldUseFallback = forceFallback || !webglSupported || contextLost;

  useEffect(() => {
    onWebGLStatusChange?.(!shouldUseFallback);
  }, [shouldUseFallback, onWebGLStatusChange]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (shouldUseFallback) {
    return (
      <div ref={containerRef} className="h-full w-full">
        <Hero3DFallback
          reason={contextLost ? 'context-lost' : forceFallback ? 'user-toggle' : 'unsupported'}
        />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="h-full w-full" data-testid="webgl-hero-canvas">
      <CanvasErrorBoundary fallback={<Hero3DFallback reason="context-lost" />}>
        <Suspense fallback={<Hero3DFallback reason="unsupported" />}>
          <WebGLStage
            inView={inView}
            reducedMotion={reducedMotion}
            onCoreInteract={onCoreInteract}
            onContextLost={() => setContextLost(true)}
          />
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
