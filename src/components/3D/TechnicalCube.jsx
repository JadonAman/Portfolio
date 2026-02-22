import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

export default function TechnicalCube() {
  const groupRef = useRef();
  const innerCubeRef = useRef();
  const outerCubeRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Create corner spheres positions
  const corners = [
    [-1, -1, -1], [1, -1, -1], [-1, 1, -1], [1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, 1],
  ];

  // Create edge lines
  const edges = [
    // Bottom square
    [[-1, -1, -1], [1, -1, -1]], [[1, -1, -1], [1, -1, 1]],
    [[1, -1, 1], [-1, -1, 1]], [[-1, -1, 1], [-1, -1, -1]],
    // Top square
    [[-1, 1, -1], [1, 1, -1]], [[1, 1, -1], [1, 1, 1]],
    [[1, 1, 1], [-1, 1, 1]], [[-1, 1, 1], [-1, 1, -1]],
    // Vertical edges
    [[-1, -1, -1], [-1, 1, -1]], [[1, -1, -1], [1, 1, -1]],
    [[1, -1, 1], [1, 1, 1]], [[-1, -1, 1], [-1, 1, 1]],
  ];

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Main group rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3;
      groupRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
    }

    // Inner cube counter-rotation
    if (innerCubeRef.current) {
      innerCubeRef.current.rotation.x = -time * 0.4;
      innerCubeRef.current.rotation.z = time * 0.3;
    }

    // Outer cube rotation
    if (outerCubeRef.current) {
      outerCubeRef.current.rotation.y = time * 0.2;
      outerCubeRef.current.rotation.z = -time * 0.1;
    }

    // Scale on interaction
    const targetScale = clicked ? 1.3 : hovered ? 1.15 : 1;
    if (groupRef.current) {
      groupRef.current.scale.x += (targetScale - groupRef.current.scale.x) * 0.1;
      groupRef.current.scale.y += (targetScale - groupRef.current.scale.y) * 0.1;
      groupRef.current.scale.z += (targetScale - groupRef.current.scale.z) * 0.1;
    }
  });

  const mainColor = clicked ? '#00d4ff' : hovered ? '#a445ff' : '#4169e1';
  const accentColor = clicked ? '#a445ff' : hovered ? '#00d4ff' : '#00ffff';

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#4169e1" />
      <pointLight position={[-10, -10, -10]} color="#a445ff" intensity={0.8} />
      <pointLight position={[0, 0, 10]} color="#00d4ff" intensity={0.6} />
      
      <group
        ref={groupRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
      >
        {/* Outer wireframe cube */}
        <Box args={[2, 2, 2]} ref={outerCubeRef}>
          <meshBasicMaterial
            color={mainColor}
            wireframe
            transparent
            opacity={0.3}
          />
        </Box>

        {/* Corner spheres */}
        {corners.map((pos, i) => (
          <Sphere key={i} args={[0.08, 16, 16]} position={pos}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </Sphere>
        ))}

        {/* Edge lines with glow */}
        {edges.map((edge, i) => (
          <Line
            key={i}
            points={edge}
            color={mainColor}
            lineWidth={2}
            transparent
            opacity={0.6}
          />
        ))}

        {/* Inner rotating core */}
        <group ref={innerCubeRef}>
          {/* Core sphere */}
          <Sphere args={[0.5, 32, 32]}>
            <meshStandardMaterial
              color={mainColor}
              emissive={mainColor}
              emissiveIntensity={1.5}
              transparent
              opacity={0.8}
              toneMapped={false}
            />
          </Sphere>

          {/* Inner rotating ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.7, 0.05, 16, 50]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>

          {/* Perpendicular ring */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.7, 0.05, 16, 50]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Orbiting particles */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (Math.PI * 2 * i) / 4;
          return (
            <Sphere
              key={`orbit-${i}`}
              args={[0.06, 16, 16]}
              position={[
                Math.cos(angle) * 1.5,
                Math.sin(angle) * 0.3,
                Math.sin(angle) * 1.5,
              ]}
            >
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={3}
                toneMapped={false}
              />
            </Sphere>
          );
        })}
      </group>
    </>
  );
}
