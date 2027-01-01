interface WallPartProps {
  left: number;
  right: number;
  bottom: number;
  top: number;
}

const WallParts = ({ left, right, bottom, top }: WallPartProps) => {
  return <mesh></mesh>;
};

export default function Wall() {
  return <group></group>;
}
