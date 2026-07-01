import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text, Html } from '@react-three/drei';
import * as THREE from 'three';
import { StatCard } from './StatCard';
import { Users, UserCheck, UserX, GraduationCap } from 'lucide-react';

interface StatsProps {
  stats: {
    total: number;
    active: number;
    inactive: number;
    graduated: number;
  };
}

const StatBox = ({ position, title, value, icon, bgColor, textColor, delay }: any) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.1;
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.05;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Html transform wrapperClass="html-stat-card" distanceFactor={10}>
          <div className="w-64 backdrop-blur-xl bg-white/10 dark:bg-slate-800/80 border border-white/20 p-6 rounded-2xl shadow-2xl transition-transform hover:scale-110">
            <StatCard
              title={title}
              value={value}
              icon={icon}
              bgColor={bgColor}
              textColor={textColor}
            />
          </div>
        </Html>
      </Float>
    </group>
  );
};

export const Scene3D: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="w-full h-[500px] relative rounded-3xl overflow-hidden shadow-2xl mb-8">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-indigo-900 to-slate-900 z-0"></div>
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} className="z-10 absolute inset-0">
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />

        <Text
          position={[0, 2.5, -2]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#000000"
        >
          SBJITMR Dashboard 3D
        </Text>

        <StatBox 
          position={[-4, 0, 0]} 
          title="Total Students" 
          value={stats.total} 
          icon={Users}
          bgColor="bg-blue-500/20"
          textColor="text-blue-300"
          delay={0}
        />
        <StatBox 
          position={[-1.33, 0, 1]} 
          title="Active" 
          value={stats.active} 
          icon={UserCheck}
          bgColor="bg-emerald-500/20"
          textColor="text-emerald-300"
          delay={1}
        />
        <StatBox 
          position={[1.33, 0, 1]} 
          title="Inactive" 
          value={stats.inactive} 
          icon={UserX}
          bgColor="bg-amber-500/20"
          textColor="text-amber-300"
          delay={2}
        />
        <StatBox 
          position={[4, 0, 0]} 
          title="Graduated" 
          value={stats.graduated} 
          icon={GraduationCap}
          bgColor="bg-purple-500/20"
          textColor="text-purple-300"
          delay={3}
        />
      </Canvas>
    </div>
  );
};
