import React from "react";
import FloatingText from "./FloatingText";
import Planet from "./Planet";
import SkillOrbit from "./SkillOrbit";
import WormholeContact from "./WormholeContact";
import Constellation from "./Constellation";

export default function GalaxyScene() {
  return (
    <>
      {/* Name + tagline */}
      <FloatingText text="Sai Naidu" position={[0, 3, 0]} size={1.2} />
      <FloatingText text="DevOps Engineer" position={[0, 2.2, 0]} size={0.5} />

      {/* Central Planet (represents you) */}
      <Planet position={[0, 0, 0]} title="My Core" color="#4f46e5" />

      {/* Skill Orbits */}
      <SkillOrbit skill="Docker" distance={4} speed={0.5} color="#0ea5e9" />
      <SkillOrbit skill="Kubernetes" distance={5} speed={0.3} color="#2563eb" />
      <SkillOrbit skill="Terraform" distance={6} speed={0.4} color="#9333ea" />
      <SkillOrbit skill="AWS" distance={7} speed={0.2} color="#f59e0b" />

      {/* Projects as planets */}
      <Planet position={[-6, -2, -1]} title="Project 1" color="#22c55e" />
      <Planet position={[6, -2, -1]} title="Project 2" color="#ef4444" />
      <Planet position={[0, -4, -1]} title="Project 3" color="#06b6d4" />

      {/* Constellation for About Me */}
      <Constellation />

      {/* Wormhole Contact */}
      <WormholeContact position={[0, 5, -2]} />
    </>
  );
}
