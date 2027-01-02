import {FLOOR_Y} from "@/app/(intro)/_config/dimensions";

interface WallPartProps {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

const WallParts = ({ minX, maxX, minY, maxY }: WallPartProps) => {
  const w = maxX - minX;
  const h = maxY - minY;
  const x = (minX + maxX) / 2;
  const y = (minY + maxY) / 2;

  return <mesh position={[x, y, -3.15]} receiveShadow>
    <boxGeometry args={[w, h, 0.3]} />
    <meshToonMaterial color={`#ffffff`} />
  </mesh>;
};

export default function Wall() {
  return <group>
    {/*왼쪽 벽*/}
    <WallParts minX={-60} maxX={-12.925} minY={FLOOR_Y} maxY={16} />
    {/*오른쪽 벽*/}
    <WallParts minX={-3.9} maxX={60} minY={FLOOR_Y} maxY={16} />
    {/*위쪽 벽*/}
    <WallParts minX={-12.925} maxX={-3.9} minY={11.723} maxY={16} />
    {/*아래쪽 벽*/}
    <WallParts minX={-12.925} maxX={-3.9} minY={FLOOR_Y} maxY={3.6} />
  </group>;
}
