import { OrbitControls } from "@react-three/drei";

export default function SceneHelpers() {
  return (
    <>
      <axesHelper args={[5]} />
      <gridHelper args={[20, 20]} position={[0, -0.01, 0]} />
      <OrbitControls />
    </>
  );
}
