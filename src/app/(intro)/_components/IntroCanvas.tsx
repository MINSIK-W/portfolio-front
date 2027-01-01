"use client";
import { Canvas } from "@react-three/fiber";
import SceneHelpers from "@/app/(intro)/_components/scene/SceneHelpers";

const isDev = process.env.NODE_ENV === "development";

export default function IntroCanvas() {
  return (
    <Canvas camera={{ position: [5, 5, 5] }}>
      <color attach="background" args={["#242424"]} />
      {isDev && <SceneHelpers />}
    </Canvas>
  );
}
