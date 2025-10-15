"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";

export default function Background3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-20">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} />
        <Float speed={2} rotationIntensity={1.2}>
          <mesh>
            <boxGeometry args={[3, 3, 3]} />
            <meshStandardMaterial color="#1D4ED8" metalness={0.4} roughness={0.2} />
          </mesh>
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
