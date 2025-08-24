import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron } from '@react-three/drei';

const Asteroid = ({ position, size = 0.5, speed = 1, color = '#8b7355' }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Движение астероида
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 0.3) * 20;
    meshRef.current.position.y = position[1] + Math.cos(time * speed * 0.2) * 12;
    meshRef.current.position.z = position[2] + Math.sin(time * speed * 0.4) * 6;
    
    // Вращение астероида
    meshRef.current.rotation.x = time * speed * 0.7;
    meshRef.current.rotation.y = time * speed * 0.5;
    meshRef.current.rotation.z = time * speed * 0.3;
  });

  return (
    <Icosahedron
      ref={meshRef}
      args={[size, 1]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        roughness={0.9}
        metalness={0.1}
        transparent
        opacity={0.8}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </Icosahedron>
  );
};

export default Asteroid;
