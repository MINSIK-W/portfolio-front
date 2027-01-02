import {FLOOR_Y} from "@/app/(intro)/_config/dimensions";

const WINDOW_MIN_X = -12.925;
const WINDOW_MAX_X = -3.9;
const WINDOW_MIN_Y = 3.6;
const WINDOW_MAX_Y = 11.723;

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
    <WallParts minX={-60} maxX={WINDOW_MIN_X} minY={FLOOR_Y} maxY={16} />
    {/*오른쪽 벽*/}
    <WallParts minX={WINDOW_MAX_X} maxX={60} minY={FLOOR_Y} maxY={16} />
    {/*위쪽 벽*/}
    <WallParts minX={WINDOW_MIN_X} maxX={WINDOW_MAX_X} minY={WINDOW_MAX_Y} maxY={16} />
    {/*아래쪽 벽*/}
    <WallParts minX={WINDOW_MIN_X} maxX={WINDOW_MAX_X} minY={FLOOR_Y} maxY={WINDOW_MIN_Y} />
  </group>;
}
