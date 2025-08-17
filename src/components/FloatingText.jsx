import React from "react";
import { Text } from "@react-three/drei";

export default function FloatingText({ text, position, size = 0.5, color = "#00ffff" }) {
  return (
    <Text
      position={position}
      fontSize={size}
      color={color}
      anchorX="center"
      anchorY="middle"
      outlineWidth={0.02}
      outlineColor="black"
    >
      {text}
    </Text>
  );
}
