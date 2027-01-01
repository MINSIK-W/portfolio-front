export default function SceneLights() {
  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 10, 3]} intensity={2} />
    </>
  );
}
