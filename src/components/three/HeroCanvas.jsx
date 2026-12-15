import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';

const StructuralFrame = () => {
  const groupRef = useRef();
  const scrollRef = useRef(0);

  // Track scroll for subtle rotation
  useMemo(() => {
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    const scroll = scrollRef.current;

    // Extremely subtle ambient rotation
    groupRef.current.rotation.x = Math.sin(time * 0.15) * 0.08 + scroll * 0.0001;
    groupRef.current.rotation.y = Math.cos(time * 0.1) * 0.12 + scroll * 0.00015;
    groupRef.current.rotation.z = Math.sin(time * 0.08) * 0.03;
  });

  const accentColor = new THREE.Color('#9DBCD6');
  const dimAccent = new THREE.Color('#193D99');

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main architectural frame - large rectangular prism */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4, 2.5, 2]} />
        <meshBasicMaterial transparent opacity={0} />
        <Edges
          scale={1}
          threshold={15}
          color={accentColor}
          lineWidth={1}
        />
      </mesh>

      {/* Inner frame - offset structure */}
      <mesh position={[0.3, -0.2, 0.3]}>
        <boxGeometry args={[2.5, 1.5, 1.2]} />
        <meshBasicMaterial transparent opacity={0} />
        <Edges
          scale={1}
          threshold={15}
          color={dimAccent}
          lineWidth={0.5}
        />
      </mesh>

      {/* Cross beam */}
      <mesh position={[-0.8, 0.8, -0.5]} rotation={[0, 0, Math.PI * 0.02]}>
        <boxGeometry args={[3, 0.08, 0.08]} />
        <meshBasicMaterial transparent opacity={0} />
        <Edges
          scale={1}
          threshold={15}
          color={dimAccent}
          lineWidth={0.5}
        />
      </mesh>

      {/* Vertical pillar accent */}
      <mesh position={[1.5, 0, 0.5]}>
        <boxGeometry args={[0.06, 3, 0.06]} />
        <meshBasicMaterial transparent opacity={0} />
        <Edges
          scale={1}
          threshold={15}
          color={accentColor}
          lineWidth={0.8}
        />
      </mesh>
    </group>
  );
};

const HeroCanvas = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-30">
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        <StructuralFrame />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
