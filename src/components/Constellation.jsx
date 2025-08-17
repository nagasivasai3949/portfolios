import React from "react";
import { Line } from "@react-three/drei";

export default function Constellation() {
  const points = [
    [-2, 1, -2],
    [-1, 2, -2],
    [0, 1, -2],
    [1, 2, -2],
    [2, 1, -2],
  ];

  return (
    <Line
      points={points}
      color="white"
      lineWidth={2}
      dashed={false}
    />
  );
}
