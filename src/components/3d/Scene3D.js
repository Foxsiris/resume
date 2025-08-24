import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import SpaceShip from './SpaceShip';
import Asteroid from './Asteroid';
import SpaceStation from './SpaceStation';
import Nebula from './Nebula';

const Scene3D = () => {
  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      zIndex: -1,
      pointerEvents: 'none'
    }}>
      <Canvas camera={{ position: [0, 0, 25], fov: 75 }}>
        {/* Космическое освещение */}
        <ambientLight intensity={0.3} />
        <pointLight position={[15, 15, 15]} intensity={1.2} color="#4facfe" />
        <pointLight position={[-15, -15, -15]} intensity={0.8} color="#00f2fe" />
        <pointLight position={[0, 20, 0]} intensity={0.6} color="#667eea" />
        <pointLight position={[0, -20, 0]} intensity={0.4} color="#764ba2" />
        
        {/* Звездное небо */}
        <Stars 
          radius={150} 
          depth={80} 
          count={25000} 
          factor={6} 
          saturation={0.5} 
          fade 
          speed={3} 
        />
        
        {/* Туманности */}
        <Nebula />
        
        {/* Космические корабли */}
        <SpaceShip position={[-10, 8, 0]} speed={0.8} color="#4facfe" />
        <SpaceShip position={[15, -5, 0]} speed={1.2} color="#00f2fe" />
        <SpaceShip position={[-8, -12, 0]} speed={0.6} color="#667eea" />
        <SpaceShip position={[12, 10, 0]} speed={1.0} color="#764ba2" />
        <SpaceShip position={[-15, 2, 0]} speed={0.9} color="#4facfe" />
        
        {/* Астероиды */}
        <Asteroid position={[-20, 6, 0]} size={0.8} speed={0.5} color="#8b7355" />
        <Asteroid position={[18, -8, 0]} size={0.6} speed={0.7} color="#a0522d" />
        <Asteroid position={[-5, 15, 0]} size={1.0} speed={0.4} color="#8b7355" />
        <Asteroid position={[8, -15, 0]} size={0.7} speed={0.8} color="#a0522d" />
        <Asteroid position={[22, 3, 0]} size={0.9} speed={0.6} color="#8b7355" />
        <Asteroid position={[-22, -10, 0]} size={0.5} speed={0.9} color="#a0522d" />
        <Asteroid position={[5, 18, 0]} size={1.2} speed={0.3} color="#8b7355" />
        <Asteroid position={[-12, -18, 0]} size={0.4} speed={1.0} color="#a0522d" />
        
        {/* Космические станции */}
        <SpaceStation position={[0, 20, -10]} speed={0.3} />
        <SpaceStation position={[25, 0, -8]} speed={0.4} />
        <SpaceStation position={[-25, -8, -12]} speed={0.2} />
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.1} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
