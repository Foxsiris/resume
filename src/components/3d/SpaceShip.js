import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cone } from '@react-three/drei';

const SpaceShip = ({ position, speed = 1, color = '#4facfe' }) => {
  const shipRef = useRef();
  const engineRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Движение корабля по орбите
    shipRef.current.position.x = position[0] + Math.sin(time * speed * 0.2) * 25;
    shipRef.current.position.y = position[1] + Math.cos(time * speed * 0.15) * 15;
    shipRef.current.position.z = position[2] + Math.sin(time * speed * 0.1) * 8;
    
    // Поворот корабля в направлении движения
    shipRef.current.rotation.y = -time * speed * 0.2;
    shipRef.current.rotation.z = Math.sin(time * speed * 0.3) * 0.1;
    
    // Анимация двигателя
    if (engineRef.current) {
      const engineGlow = 1 + Math.sin(time * speed * 5) * 0.5;
      engineRef.current.scale.set(1, 1, engineGlow);
    }
  });

  return (
    <group ref={shipRef} position={position}>
      {/* Корпус корабля */}
      <Box args={[1.5, 0.5, 0.3]}>
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </Box>
      
      {/* Нос корабля */}
      <Cone
        args={[0.25, 0.8, 8]}
        position={[0.75, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.9}
          roughness={0.1}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </Cone>
      
      {/* Крылья */}
      <Box args={[0.3, 1.2, 0.1]} position={[0, 0.6, 0]}>
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Box>
      
      <Box args={[0.3, 1.2, 0.1]} position={[0, -0.6, 0]}>
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.3}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Box>
      
      {/* Двигатель */}
      <Cone
        ref={engineRef}
        args={[0.15, 1, 8]}
        position={[-1.2, 0, 0]}
        rotation={[0, 0, -Math.PI / 2]}
      >
        <meshStandardMaterial
          color="#ff6b6b"
          transparent
          opacity={0.8}
          metalness={0.1}
          roughness={0.1}
          emissive="#ff6b6b"
          emissiveIntensity={0.8}
        />
      </Cone>
    </group>
  );
};

export default SpaceShip;
