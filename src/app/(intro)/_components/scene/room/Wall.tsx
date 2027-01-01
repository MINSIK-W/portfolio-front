interface WallPartProps {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

const WallParts = ({ minX, maxX, minY, maxY }: WallPartProps) => {
  return <mesh></mesh>;
};

export default function Wall() {
  return <group></group>;
}
