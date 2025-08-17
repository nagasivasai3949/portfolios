import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Planet({ position, title, color }) {
  const ref = useRef();
  useFrame(() => {
    ref.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
    </mesh>
  );
}
