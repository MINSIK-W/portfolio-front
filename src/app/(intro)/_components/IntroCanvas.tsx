"use client";
import { Canvas } from "@react-three/fiber";
import SceneHelpers from "@/app/(intro)/_components/scene/SceneHelpers";
import Floor from "@/app/(intro)/_components/scene/room/Floor";
import SceneLights from "@/app/(intro)/_components/scene/SceneLights";
import Wall from "@/app/(intro)/_components/scene/room/Wall";

const isDev = process.env.NODE_ENV === "development";

export default function IntroCanvas() {
  return (
    <Canvas camera={{ position: [5, 5, 5] }}>
      <color attach="background" args={["#242424"]} />
      {isDev && <SceneHelpers />}
      <SceneLights />
      <Floor />
      <Wall />
    </Canvas>
  );
}
