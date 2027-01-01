"use client";
import { Canvas } from "@react-three/fiber";

export default function IntroCanvas() {
  return (
    <Canvas>
      <color attach="background" args={["#242424"]} />
    </Canvas>
  );
}
