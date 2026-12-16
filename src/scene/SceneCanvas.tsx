import { Canvas } from '@react-three/fiber';
import { WellScene } from './WellScene';
import { usePortfolioStore } from '../store/usePortfolioStore';

export function SceneCanvas() {
  const isMobile = usePortfolioStore((s) => s.isMobile);
  const setCursorNDC = usePortfolioStore((s) => s.setCursorNDC);

  return (
    <div
      className="fixed inset-0 z-0"
      onPointerMove={(e) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = -((e.clientY / window.innerHeight) * 2 - 1);
        setCursorNDC(x, y);
      }}
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [0, 6.8, 1.6], fov: 48, near: 0.1, far: 80 }}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          toneMappingExposure: 1.05,
        }}
      >
        <WellScene />
      </Canvas>
    </div>
  );
}
