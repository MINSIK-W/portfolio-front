import { FLOOR_Y } from "@/app/(intro)/_config/dimensions";
import { useEffect, useMemo } from "react";
import { createGradientMap } from "@/app/(intro)/_lib/createGradientMap";

export default function Floor() {
  const gradientMap = useMemo(() => createGradientMap(), []);
  useEffect(() => {
    return () => {
      gradientMap.dispose();
    };
  }, [gradientMap]);
  return (
    <mesh position={[0, FLOOR_Y - 0.1, 9]} receiveShadow>
      <boxGeometry args={[120, 0.2, 24]} />
      <meshToonMaterial color="#cfae8a" gradientMap={gradientMap} />
    </mesh>
  );
}
