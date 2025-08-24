import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Torus, Cylinder } from '@react-three/drei';

const SpaceStation = ({ position, speed = 0.5 }) => {
  const stationRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Медленное вращение станции
    stationRef.current.rotation.y = time * speed * 0.1;
    stationRef.current.rotation.x = Math.sin(time * speed * 0.05) * 0.1;
    
    // Легкое движение
    stationRef.current.position.y = position[1] + Math.sin(time * speed * 0.3) * 2;
  });

  return (
    <group ref={stationRef} position={position}>
      {/* Центральный модуль */}
      <Cylinder args={[1, 1, 3, 8]}>
        <meshStandardMaterial
          color="#e0e0e0"
          metalness={0.8}
          roughness={0.2}
          emissive="#4facfe"
          emissiveIntensity={0.1}
        />
      </Cylinder>
      
      {/* Вращающееся кольцо */}
      <Torus args={[3, 0.3, 8, 16]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          color="#c0c0c0"
          metalness={0.9}
          roughness={0.1}
          emissive="#00f2fe"
          emissiveIntensity={0.2}
        />
      </Torus>
      
      {/* Солнечные панели */}
      <Box args={[0.1, 4, 2]} position={[2, 0, 0]}>
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.5}
          roughness={0.3}
          emissive="#667eea"
          emissiveIntensity={0.3}
        />
      </Box>
      
      <Box args={[0.1, 4, 2]} position={[-2, 0, 0]}>
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.5}
          roughness={0.3}
          emissive="#667eea"
          emissiveIntensity={0.3}
        />
      </Box>
      
      {/* Антенны */}
      <Cylinder args={[0.05, 0.05, 2, 8]} position={[0, 2, 0]}>
        <meshStandardMaterial
          color="#ffffff"
          metalness={0.8}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </Cylinder>
      
      <Cylinder args={[0.05, 0.05, 2, 8]} position={[0, -2, 0]}>
        <meshStandardMaterial
          color="#ffffff"
          metalness={0.8}
          roughness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.2}
        />
      </Cylinder>
    </group>
  );
};

export default SpaceStation;

