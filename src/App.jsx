import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import GalaxyScene from "./components/GalaxyScene";
import HudOverlay from "./components/HudOverlay";

export default function App() {
  return (
    <div className="w-screen h-screen relative">
      {/* 3D Scene */}
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <color attach="background" args={["#050510"]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />
        <Stars radius={200} depth={60} count={8000} factor={4} fade />
        <GalaxyScene />
        <OrbitControls enableZoom={true} />
      </Canvas>

      {/* HUD Overlay */}
      <HudOverlay />
    </div>
  );
}
