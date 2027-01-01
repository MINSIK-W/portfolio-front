export const deviceFor = (w: number, h: number, t: boolean) => {
  if (w < 600 || (t && h < 500)) return "phone";
  return w <= 1400 ? "tablet" : "computer";
};
