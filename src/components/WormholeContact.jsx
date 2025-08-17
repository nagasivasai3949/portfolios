import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function WormholeContact({ position }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.rotation.z += 0.02;
    ref.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 2) * 0.1);
  });

  return (
    <mesh
      ref={ref}
      position={position}
      onClick={() => window.open("mailto:sai.naidu@example.com")}
    >
      <torusGeometry args={[1, 0.3, 16, 100]} />
      <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1.2} />
    </mesh>
  );
}
