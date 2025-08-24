import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

const NebulaParticle = ({ position, size, color, speed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Медленное движение частиц туманности
    meshRef.current.position.x = position[0] + Math.sin(time * speed * 0.1) * 5;
    meshRef.current.position.y = position[1] + Math.cos(time * speed * 0.08) * 3;
    meshRef.current.position.z = position[2] + Math.sin(time * speed * 0.12) * 2;
    
    // Пульсация
    const scale = 1 + Math.sin(time * speed * 0.5) * 0.3;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <Sphere
      ref={meshRef}
      args={[size, 16, 16]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.3}
        metalness={0.1}
        roughness={0.9}
        emissive={color}
        emissiveIntensity={0.4}
      />
    </Sphere>
  );
};

const Nebula = () => {
  const particles = [
    // Синие частицы
    { position: [-15, 10, -20], size: 3, color: '#4facfe', speed: 0.8 },
    { position: [-20, 5, -18], size: 2.5, color: '#00f2fe', speed: 0.6 },
    { position: [-12, 8, -22], size: 4, color: '#667eea', speed: 0.7 },
    { position: [-18, 12, -16], size: 3.5, color: '#4facfe', speed: 0.9 },
    
    // Фиолетовые частицы
    { position: [15, -8, -20], size: 2.8, color: '#764ba2', speed: 0.5 },
    { position: [20, -12, -18], size: 3.2, color: '#9b59b6', speed: 0.8 },
    { position: [12, -5, -22], size: 2.2, color: '#8e44ad', speed: 0.6 },
    { position: [18, -10, -16], size: 4.5, color: '#764ba2', speed: 0.7 },
    
    // Центральные частицы
    { position: [0, 15, -25], size: 5, color: '#4facfe', speed: 0.4 },
    { position: [5, 18, -20], size: 3.8, color: '#00f2fe', speed: 0.6 },
    { position: [-5, 12, -28], size: 4.2, color: '#667eea', speed: 0.5 },
    { position: [0, -15, -25], size: 4.8, color: '#764ba2', speed: 0.3 },
  ];

  return (
    <group>
      {particles.map((particle, index) => (
        <NebulaParticle
          key={index}
          position={particle.position}
          size={particle.size}
          color={particle.color}
          speed={particle.speed}
        />
      ))}
    </group>
  );
};

export default Nebula;

