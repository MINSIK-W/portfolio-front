import * as THREE from "three";
export function createGradientMap() {
  const steps = [70, 160, 255];
  const data = steps.map((n) => [n, n, n, 255]).flat();
  const pixels = new Uint8Array(data);

  const gradient = new THREE.DataTexture(pixels, steps.length, 1);

  gradient.needsUpdate = true;
  return gradient;
}
