import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';

const FloatingCube = ({ position, size = 1, color = '#ff6b6b', speed = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.5;
    meshRef.current.rotation.y = Math.cos(time * speed) * 0.5;
    meshRef.current.rotation.z = Math.sin(time * speed * 0.7) * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 2) * 0.8;
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 1.5) * 0.3;
  });

  return (
    <Box
      ref={meshRef}
      args={[size, size, size]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.9}
        metalness={0.2}
        roughness={0.1}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </Box>
  );
};

export default FloatingCube;
