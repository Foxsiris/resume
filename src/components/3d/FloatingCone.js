import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cone } from '@react-three/drei';

const FloatingCone = ({ position, radius = 0.3, height = 0.6, color = '#26a69a', speed = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.3;
    meshRef.current.rotation.y = Math.cos(time * speed) * 0.3;
    meshRef.current.rotation.z = time * speed * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 1.9) * 0.8;
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 1.3) * 0.4;
  });

  return (
    <Cone
      ref={meshRef}
      args={[radius, height, 8]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.8}
        metalness={0.2}
        roughness={0.3}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </Cone>
  );
};

export default FloatingCone;
