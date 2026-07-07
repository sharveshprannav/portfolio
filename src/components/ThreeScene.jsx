import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// An interactive wireframe sphere and particle cloud
function InteractiveSphere() {
  const meshRef = useRef();
  const pointsRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const { x, y } = state.pointer;
    
    // Smoothly rotate the sphere base rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.002;

      // React to mouse movement by tilting
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, meshRef.current.rotation.y + x * 0.5, 0.1);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, meshRef.current.rotation.x - y * 0.5, 0.1);
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y -= 0.003;
      pointsRef.current.rotation.x -= 0.001;

      pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, pointsRef.current.rotation.y - x * 0.3, 0.1);
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, pointsRef.current.rotation.x + y * 0.3, 0.1);
    }
  });

  // Generate random particles coords once using useMemo to prevent recreating the buffer on every frame
  const positions = React.useMemo(() => {
    const particleCount = 200;
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Distribute randomly inside a spherical shell
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6 + Math.random() * 0.5; // Radius slightly larger than the inner sphere

      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <group>
      {/* Outer Particle Cloud */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <PointMaterial
          transparent
          color="#4da8ff"
          size={0.06}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.65}
        />
      </points>

      {/* Inner Wireframe Sphere */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[1.2, 24, 24]} />
        <meshBasicMaterial
          color={hovered ? '#4da8ff' : '#1f3864'}
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

function WebGLFallback() {
  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[450px] flex items-center justify-center relative select-none">
      {/* Sleek rotating ring fallback with CSS animations */}
      <div className="absolute w-48 h-48 rounded-full border border-dashed border-[#4da8ff]/30 animate-[spin_40s_linear_infinite]" />
      <div className="absolute w-40 h-40 rounded-full border border-dashed border-[#1f3864]/50 animate-[spin_20s_linear_infinite_reverse]" />
      <div className="absolute w-32 h-32 rounded-full border border-[#4da8ff]/20 animate-pulse" />
      <div className="text-center z-10 p-4">
        <p className="text-xs font-mono text-gray-500 tracking-wider">3D VIEWPORT DEGRADED</p>
        <p className="text-[10px] font-mono text-[#4da8ff]/60 mt-1">Glow system running in 2D compatibility mode</p>
      </div>
    </div>
  );
}

export default function ThreeScene() {
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        const available = !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
        setWebglAvailable(available);
      } catch (e) {
        setWebglAvailable(false);
      }
    };
    checkWebGL();
  }, []);

  if (!webglAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[450px] relative pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }} onError={() => setWebglAvailable(false)}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <InteractiveSphere />
        {/* Subtle OrbitControls with auto-rotate and no zoom */}
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
