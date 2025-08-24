import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Torus } from '@react-three/drei';

const FloatingTorus = ({ position, radius = 0.5, tube = 0.2, color = '#ffa726', speed = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.4;
    meshRef.current.rotation.y = Math.cos(time * speed) * 0.4;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 1.6) * 0.7;
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 1.1) * 0.5;
    meshRef.current.rotation.z = time * speed * 0.5;
  });

  return (
    <Torus
      ref={meshRef}
      args={[radius, tube, 16, 32]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.85}
        metalness={0.3}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.25}
      />
    </Torus>
  );
};

export default FloatingTorus;
