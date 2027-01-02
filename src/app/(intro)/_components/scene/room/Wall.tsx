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
    <WallParts minX={-5} maxX={5} minY={0} maxY={5} />
  </group>;
}
