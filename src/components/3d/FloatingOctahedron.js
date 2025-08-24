import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Octahedron } from '@react-three/drei';

const FloatingOctahedron = ({ position, radius = 0.4, color = '#ab47bc', speed = 1 }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(time * speed) * 0.6;
    meshRef.current.rotation.y = Math.cos(time * speed) * 0.6;
    meshRef.current.rotation.z = Math.sin(time * speed * 0.8) * 0.4;
    meshRef.current.position.y = position[1] + Math.sin(time * speed * 2.2) * 0.9;
    meshRef.current.position.x = position[0] + Math.cos(time * speed * 1.7) * 0.6;
    meshRef.current.scale.x = 1 + Math.sin(time * speed * 4) * 0.15;
    meshRef.current.scale.y = 1 + Math.sin(time * speed * 4) * 0.15;
    meshRef.current.scale.z = 1 + Math.sin(time * speed * 4) * 0.15;
  });

  return (
    <Octahedron
      ref={meshRef}
      args={[radius, 0]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.9}
        metalness={0.5}
        roughness={0.1}
        emissive={color}
        emissiveIntensity={0.3}
      />
    </Octahedron>
  );
};

export default FloatingOctahedron;
