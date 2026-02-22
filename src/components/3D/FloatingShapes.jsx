import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Box, Torus } from '@react-three/drei';

function FloatingShape({ position, geometry = 'sphere', color }) {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.2;
    meshRef.current.rotation.y = Math.cos(time * 0.2) * 0.2;
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.3;
  });

  const geometryComponent = {
    sphere: <Sphere args={[1, 32, 32]} />,
    box: <Box args={[1.5, 1.5, 1.5]} />,
    torus: <Torus args={[1, 0.4, 16, 100]} />,
  };

  return (
    <mesh ref={meshRef} position={position}>
      {geometryComponent[geometry]}
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

export default function FloatingShapes() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a855f7" />
      <pointLight position={[10, 10, 5]} intensity={0.5} color="#06b6d4" />
      
      <FloatingShape position={[-4, 2, -5]} geometry="sphere" color="#a855f7" />
      <FloatingShape position={[4, -2, -5]} geometry="box" color="#06b6d4" />
      <FloatingShape position={[0, 0, -8]} geometry="torus" color="#ec4899" />
      <FloatingShape position={[-3, -3, -6]} geometry="sphere" color="#3b82f6" />
      <FloatingShape position={[3, 3, -7]} geometry="box" color="#10b981" />
    </>
  );
}
