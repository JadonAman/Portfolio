import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

export default function InteractiveOrb() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * 0.2) * 0.1;
    meshRef.current.rotation.y = Math.cos(time * 0.3) * 0.1;
    
    // Smooth scale transition
    const targetScale = clicked ? 1.3 : hovered ? 1.2 : 1;
    meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.1;
    meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.1;
    meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.1;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#00ff41" intensity={0.8} />
      <pointLight position={[0, 0, 10]} color="#00d4ff" intensity={0.8} />
      
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        <Sphere args={[2, 64, 64]}>
          <MeshDistortMaterial
            color={clicked ? '#00ffff' : hovered ? '#00d4ff' : '#00ff41'}
            attach="material"
            distort={0.4}
            speed={hovered ? 3 : 1.5}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </mesh>
    </>
  );
}
