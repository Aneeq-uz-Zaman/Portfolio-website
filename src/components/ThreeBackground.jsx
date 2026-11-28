import React, { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';

function Particles({ count = 100 }) {
  const points = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
      const isTeal = Math.random() > 0.4;
      if (isTeal) {
        col[i * 3] = 0.18; col[i * 3 + 1] = 0.83; col[i * 3 + 2] = 0.72;
      } else {
        col[i * 3] = 1.0;  col[i * 3 + 1] = 0.54; col[i * 3 + 2] = 0.24;
      }
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.035;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.018) * 0.08;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color"    count={count} array={colors}    itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function FloatingIco({ position, color, speed, scale }) {
  const mesh = useRef();
  const origY = position[1];
  useFrame((state, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += 0.24 * speed * delta;
    mesh.current.rotation.y += 0.36 * speed * delta;
    mesh.current.position.y = origY + Math.sin(state.clock.elapsedTime * 0.4 * speed) * 0.5;
  });
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color={color} wireframe transparent opacity={0.28} />
    </mesh>
  );
}

function RotatingKnot({ position }) {
  const mesh = useRef();
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.22;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.17;
  });
  return (
    <mesh ref={mesh} position={position}>
      <torusKnotGeometry args={[1, 0.3, 80, 12]} />
      <meshStandardMaterial color="#ff8a3d" wireframe transparent opacity={0.18} />
    </mesh>
  );
}

/* Render at ~30fps and only while the tab is visible: halves GPU work with no
   visible difference for slow ambient motion, and keeps scrolling smooth. */
function FrameLimiter({ fps }) {
  const invalidate = useThree((st) => st.invalidate);
  useEffect(() => {
    const id = setInterval(() => { if (!document.hidden) invalidate(); }, 1000 / fps);
    return () => clearInterval(id);
  }, [fps, invalidate]);
  return null;
}

function Scene({ light }) {
  return (
    <>
      <FrameLimiter fps={light ? 24 : 30} />
      <ambientLight intensity={0.5} />
      <Particles count={light ? 45 : 120} />
      <FloatingIco position={[-5.5,  2,   -4]} color="#2ed3b7" speed={0.8} scale={0.9} />
      <FloatingIco position={[ 6,   -1.5, -5]} color="#ff8a3d" speed={1.2} scale={0.7} />
      {!light && <FloatingIco position={[-1.5, -4,   -7]} color="#8cf1de" speed={0.6} scale={1.4} />}
      {!light && <FloatingIco position={[ 3.5,  4,   -6]} color="#ffd2b3" speed={1.0} scale={0.5} />}
      {!light && <RotatingKnot position={[5.5, -0.5, -7]} />}
    </>
  );
}

export default function ThreeBackground() {
  const [light, setLight] = useState(null);
  useEffect(() => {
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const lowCores = (navigator.hardwareConcurrency || 8) <= 4;
    setLight(coarse || lowCores || window.innerWidth < 768);
  }, []);
  if (light === null) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -10, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'default' }}
        dpr={1}
        frameloop="demand"
      >
        <Suspense fallback={null}>
          <Scene light={light} />
        </Suspense>
      </Canvas>
    </div>
  );
}
