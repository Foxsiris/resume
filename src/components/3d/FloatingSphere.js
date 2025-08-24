import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

const FloatingSphere = ({ position, radius = 0.5, color = '#4ecdc4', speed = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.3;
    meshRef.current.rotation.z = Math.cos(time * speed) * 0.3;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 1.8) * 0.6;
    meshRef.current.position.x = position[0] + Math.cos(time * speed * 1.2) * 0.4;
    meshRef.current.scale.x = 1 + Math.sin(time * speed * 3) * 0.1;
    meshRef.current.scale.y = 1 + Math.sin(time * speed * 3) * 0.1;
    meshRef.current.scale.z = 1 + Math.sin(time * speed * 3) * 0.1;
  });

  return (
    <Sphere
      ref={meshRef}
      args={[radius, 32, 32]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.8}
        metalness={0.4}
        roughness={0.1}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
};

export default FloatingSphere;
